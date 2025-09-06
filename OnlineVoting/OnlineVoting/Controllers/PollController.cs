using Microsoft.AspNetCore.Mvc;
using OnlineVoting.Data;

namespace OnlineVoting.Controllers
{
    public class PollController : Controller
    {
        private readonly VotingDbContext context;

        public PollController(VotingDbContext dbContext )
            {
                this.context = context;
            }


        
     
        public IActionResult Index()
        {
            return View();
        }
    }
}
