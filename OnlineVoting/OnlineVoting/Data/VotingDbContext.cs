using Microsoft.EntityFrameworkCore;
using OnlineVoting.Models.Entities;

namespace OnlineVoting.Data
{
    public class VotingDbContext:DbContext
    {

        public VotingDbContext(DbContextOptions<VotingDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Poll> Polls { get; set; }
        public DbSet<Option> Options { get; set; }
        public DbSet<Vote> Votes { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<Poll>()
                .HasOne(p => p.CreatedBy)
                .WithMany()
                .HasForeignKey(p => p.CreatedById)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Option>()
                .HasOne(o => o.Poll)
                .WithMany(p => p.Options)
                .HasForeignKey(o => o.PollId);

            modelBuilder.Entity<Vote>()
        .HasOne(v => v.Poll)
        .WithMany(p => p.Votes)
        .HasForeignKey(v => v.PollId)
        .OnDelete(DeleteBehavior.Restrict);  // or NoAction

            modelBuilder.Entity<Vote>()
                .HasOne(v => v.User)
                .WithMany(u => u.Votes)
                .HasForeignKey(v => v.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Vote>()
                .HasOne(v => v.Option)
                .WithMany(o => o.Votes)
                .HasForeignKey(v => v.OptionId)
                .OnDelete(DeleteBehavior.Cascade);
        }

        }
}
