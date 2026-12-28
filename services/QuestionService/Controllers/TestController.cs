using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuestionService.Controllers;

public class TestController : BaseController
{
    [HttpGet("errors")]
    public ActionResult GerErrorRespose(int code)
    {
        ModelState.AddModelError("Problem one", "Validation problem  one");
        ModelState.AddModelError("Problem two", "Validation problem  two");
        return code switch
        {
            400 => BadRequest(),
            401 => Unauthorized(),
            403 => Forbid(),
            404 => NotFound(),
            500 => throw new Exception("Internal server error"),
            _ => ValidationProblem(ModelState),
        };
    }

    [Authorize]
    [HttpGet("auth")]
    public ActionResult GetAuthResponse()
    {
        var user = User.FindFirstValue("name");
        return Ok($"{user} has been Authorize");
    }
}
