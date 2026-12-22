using Contracts;
using Typesense;

namespace SearchService.MessageHandlers;

public class AnswerCountHandler(ITypesenseClient client)
{
    public async Task HandleAsync(UpdatedAnswerCount updatedAnswerCount)
    {
        await client.UpdateDocument(
            "questions",
            updatedAnswerCount.QuestionId,
            new { updatedAnswerCount.AnswerCount }
        );
    }

}
