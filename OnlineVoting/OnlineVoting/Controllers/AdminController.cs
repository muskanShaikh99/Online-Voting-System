using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OnlineVoting.Data;
using OnlineVoting.Models.Dtos;
using OnlineVoting.Models.Entities;

namespace OnlineVoting.Controllers
{
    public class AdminController : ControllerBase
    {
        private readonly VotingDbContext context;

        public AdminController(VotingDbContext dbcontext)
        {
            this.context = dbcontext;
        }

        //[HttpPut]
        //public async Task<IActionResult>ApproveUser(int id)
        //{
        //    var user=await context.Users.FindAsync(id);

        //    if (user == null)   return NotFound();

        //    user.IsActive = true;
        //    await context.SaveChangesAsync();
        //    return Ok(user);
        //}


        [HttpGet("getAllUsers")]
        public async Task<IActionResult> getUsers()
        {
            var users = await context.Users
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.Email,
                    u.Role
                })
                .ToListAsync();

            return Ok(users);
        }

        //Active/deactive user
        [HttpPatch("{id}/status")]
        public IActionResult UpdateUserStatus(int id, [FromBody]  bool isActive)
        {
            var user=context.Users.Find(id);
            if(user == null)   return NotFound();

            user.IsActive = isActive;
            context.SaveChanges();
            return Ok(user);

        }

        [HttpPost("polls")]
        public IActionResult createPoll([FromBody]  CreatePollDto pollDto)
        {

            var poll = new Poll
            {
                Title=pollDto.Title,
                Description=pollDto.Description,
                CreatedById=pollDto.CreatedById,
                StartDate=pollDto.StartDate,
                EndDate=pollDto.EndDate,
            };
            context.Polls.Add(poll);
            context.SaveChanges();
            return Ok(poll);
        }
    }
}
