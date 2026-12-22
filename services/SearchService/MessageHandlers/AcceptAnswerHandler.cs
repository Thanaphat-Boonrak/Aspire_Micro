using Contracts;
using Typesense;

namespace SearchService.MessageHandlers;

public class AcceptAnswerHandler(ITypesenseClient client)
{
    public async Task HandleAsync(AnswerAccepted answerAccepted)
    {
        await client.UpdateDocument(
            "questions",
            answerAccepted.QuestionId,
            new { HasAcceptedAnswer = answerAccepted.Accepted }
        );
    }
}
