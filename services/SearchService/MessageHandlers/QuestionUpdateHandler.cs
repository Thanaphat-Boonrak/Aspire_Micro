using System.Text.RegularExpressions;
using Contracts;
using Typesense;

namespace SearchService.MessageHandlers;

public class QuestionUpdateHandler(ITypesenseClient client)
{
    public async Task HandleAsync(QuestionUpdated message)
    {
        await client.UpdateDocument(
            "questions",
            message.QuesitonId,
            new
            {
                message.Title,
                Content = StripeHtml(message.Content),
                Tags = message.Tag.ToArray(),
            }
        );
    }

    private static string StripeHtml(string Content)
    {
        return Regex.Replace(Content, "<.*?>", string.Empty);
    }
}
