using System.ComponentModel.DataAnnotations;

namespace LMSWebAPI.Models
{
    public class LoginRequest
    {
        [Required]
        [EmailAddress]
        public string UserEmail { get; set; } = string.Empty;

        [Required]
        public string UserPassword { get; set; } = string.Empty;
    }
}
