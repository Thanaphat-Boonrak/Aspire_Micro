using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuestionService.Data;
using QuestionService.Models;

namespace QuestionService.Controllers;

public class TagsController(QuestionDbContext context) : BaseController
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<Tag>>> GetAllTags()
    {
        return await context.Tags.OrderBy(x => x.Name).ToListAsync();
    }
}
