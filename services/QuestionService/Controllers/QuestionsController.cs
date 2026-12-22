using System.Security.Claims;
using Contracts;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuestionService.Data;
using QuestionService.Dtos;
using QuestionService.Models;
using QuestionService.Services;
using Wolverine;

namespace QuestionService.Controllers;

public class QuestionsController(QuestionDbContext context, IMessageBus bus, TagService tagService)
    : BaseController
{
    [Authorize]
    [HttpPost]
    public async Task<ActionResult<Question>> CreateQuestion(CreateQuestionDto createQuestion)
    {
        if (!await tagService.AreTagsValidAsync(createQuestion.Tags))
        {
            return BadRequest($"Invalid tags: {string.Join(",", createQuestion.Tags)}");
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var name = User.FindFirstValue("name");

        if (userId is null || name is null)
        {
            return BadRequest("Cannot get user details");
        }

        var question = new Question
        {
            Title = createQuestion.Title,
            Content = createQuestion.Content,
            TagSlugs = createQuestion.Tags,
            AskerId = userId,
            AskerDisplayName = name,
        };

        context.Questions.Add(question);
        await context.SaveChangesAsync();

        await bus.PublishAsync(
            new QuestionCreated(
                question.Id,
                question.Title,
                question.Content,
                question.CreatedAt,
                question.TagSlugs
            )
        );

        return Created($"/questions/{question.Id}", question);
    }

    [HttpGet]
    public async Task<ActionResult<List<Question>>> GetQuestions(string? tag)
    {
        var query = context.Questions.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(tag))
        {
            query = query.Where(q => q.TagSlugs.Contains(tag));
        }

        var questions = await query.OrderByDescending(q => q.CreatedAt).ToListAsync();

        return Ok(questions);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Question>> GetQuestionById(string id)
    {
        var question = await context
            .Questions.Include(q => q.Answers)
            .FirstOrDefaultAsync(q => q.Id == id);

        if (question is null)
        {
            return NotFound();
        }

        await context
            .Questions.Where(q => q.Id == id)
            .ExecuteUpdateAsync(setters =>
                setters.SetProperty(q => q.ViewCount, q => q.ViewCount + 1)
            );

        question.ViewCount++;
        return Ok(question);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<ActionResult<Question>> UpdateQuestion(
        string id,
        CreateQuestionDto updateQuestion
    )
    {
        var question = await context.Questions.FindAsync(id);
        if (question is null)
        {
            return NotFound();
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId))
        {
            return BadRequest("Cannot get user details");
        }

        if (question.AskerId != userId)
        {
            return Forbid();
        }

        if (!await tagService.AreTagsValidAsync(updateQuestion.Tags))
        {
            return BadRequest($"Invalid tags: {string.Join(",", updateQuestion.Tags)}");
        }

        question.Title = updateQuestion.Title;
        question.Content = updateQuestion.Content;
        question.TagSlugs = updateQuestion.Tags;
        question.UpdatedAt = DateTime.UtcNow;

        await context.SaveChangesAsync();

        await bus.PublishAsync(
            new QuestionUpdated(id, updateQuestion.Title, updateQuestion.Content, question.TagSlugs)
        );

        return Ok(question);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteQuestion(string id)
    {
        var question = await context.Questions.FindAsync(id);
        if (question is null)
        {
            return NotFound();
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId))
        {
            return BadRequest("Cannot get user details");
        }

        if (question.AskerId != userId)
        {
            return Forbid();
        }

        context.Questions.Remove(question);
        await context.SaveChangesAsync();

        await bus.PublishAsync(new QuestionDeleted(id));
        return NoContent();
    }

    [Authorize]
    [HttpPost("{questionId}/answers")]
    public async Task<ActionResult<Answer>> CreateAnswer(string questionId, CreateAnswerDto dto)
    {
        var question = await context.Questions.FindAsync(questionId);
        if (question is null)
        {
            return NotFound();
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var name = User.FindFirstValue("name");

        if (userId is null || name is null)
        {
            return BadRequest("Cannot get user details");
        }

        var answer = new Answer
        {
            Content = dto.Content,
            UserId = userId,
            UserDisplayName = name,
            QuestionId = questionId,
        };

        question.Answers.Add(answer);
        question.AnswerCount++;

        await context.SaveChangesAsync();
        await bus.PublishAsync(new UpdatedAnswerCount(questionId, question.AnswerCount));

        return Created($"/questions/{questionId}/answers/{answer.Id}", answer);
    }

    [HttpGet("{questionId}/answers/{answerId}")]
    public async Task<ActionResult<Answer>> GetAnswer(string questionId, string answerId)
    {
        var answer = await context
            .Answers.AsNoTracking()
            .FirstOrDefaultAsync(a => a.QuestionId == questionId && a.Id == answerId);

        return answer is null ? NotFound() : Ok(answer);
    }

    [Authorize]
    [HttpPut("{questionId}/answers/{answerId}")]
    public async Task<IActionResult> UpdateAnswer(
        string questionId,
        string answerId,
        CreateAnswerDto dto
    )
    {
        var answer = await context.Answers.FindAsync(answerId);
        if (answer is null)
        {
            return NotFound();
        }

        if (answer.QuestionId != questionId)
        {
            return BadRequest("Cannot update answer details");
        }

        answer.Content = dto.Content;
        answer.UpdatedAt = DateTime.UtcNow;

        await context.SaveChangesAsync();
        return NoContent();
    }

    [Authorize]
    [HttpDelete("{questionId}/answers/{answerId}")]
    public async Task<IActionResult> DeleteAnswer(string questionId, string answerId)
    {
        var answer = await context.Answers.FindAsync(answerId);
        var question = await context.Questions.FindAsync(questionId);

        if (answer is null || question is null)
        {
            return NotFound();
        }

        if (answer.QuestionId != questionId || answer.Accepted)
        {
            return BadRequest("Cannot delete this answer");
        }

        context.Answers.Remove(answer);
        question.AnswerCount = Math.Max(0, question.AnswerCount - 1);

        await context.SaveChangesAsync();
        await bus.PublishAsync(new UpdatedAnswerCount(questionId, question.AnswerCount));

        return NoContent();
    }

    [Authorize]
    [HttpPost("{questionId}/answers/{answerId}/accept")]
    public async Task<IActionResult> AcceptAnswer(string questionId, string answerId)
    {
        var answer = await context.Answers.FindAsync(answerId);
        var question = await context.Questions.FindAsync(questionId);

        if (answer is null || question is null)
        {
            return NotFound();
        }

        if (answer.QuestionId != questionId || question.HasAcceptedAnswer)
        {
            return BadRequest("Cannot accept answer");
        }

        answer.Accepted = true;
        answer.UpdatedAt = DateTime.UtcNow;
        question.HasAcceptedAnswer = true;

        await context.SaveChangesAsync();
        await bus.PublishAsync(new AnswerAccepted(questionId, question.HasAcceptedAnswer));

        return NoContent();
    }

    public ActionResult GerErrorRespose(int code)
    {
        ModelState.AddModelError("Problem one", "Validation problem  one");
        ModelState.AddModelError("Problem two", "Validation problem  two");
        return code switch
        {
            400 => BadRequest("Opoosite of good request"),
            401 => Unauthorized(),
            403 => Forbid(),
            404 => NotFound(),
            500 => throw new Exception("Internal server error"),
            _ => ValidationProblem(ModelState),
        };
    }
}
