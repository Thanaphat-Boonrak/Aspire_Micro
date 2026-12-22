using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using QuestionService.Data;
using QuestionService.Models;

namespace QuestionService.Services;

public class TagService(IMemoryCache cache, QuestionDbContext context)
{
    private const string CacheKey = "tags";

    public async Task<bool> AreTagsValidAsync(List<string> slugs)
    {
        var tags = await GetTags();
        var tagSet = tags.Select(static x => x.Slug).ToHashSet(StringComparer.OrdinalIgnoreCase);

        return slugs.All(tagSet.Contains);
    }

    private async Task<List<Tag>> GetTags()
    {
        return await cache.GetOrCreateAsync(
                CacheKey,
                async entry =>
                {
                    entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromHours(2);
                    var tags = await context.Tags.AsNoTracking().ToListAsync();
                    return tags;
                }
            ) ?? [];
    }
}
