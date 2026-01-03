using Microsoft.Extensions.Configuration; // For accessing configuration values (e.g., from appsettings.json)
using Microsoft.IdentityModel.Tokens; // Provides token encryption and signing support
using System.IdentityModel.Tokens.Jwt; // For creating and handling JWT tokens
using System.Security.Claims; // Provides the Claim class for user identity info
using System.Text; // For encoding the secret key into bytes

namespace Inventory_Project.Services
{
    public class TokenService
    {
        private readonly IConfiguration _config; // To read JWT settings from appsettings.json

        // Constructor injection of IConfiguration
        public TokenService(IConfiguration config) => _config = config;

        // Method to generate JWT token based on a given username
        public string GenerateToken(string username, String Role,int id)
        {
            // Define the claims (key-value data) that will be included in the token payload
            var claims = new[]
            {
            new Claim("Name", username), // Standard claim for username (used in User.Identity.Name)
            new Claim("Role", Role),    // Standard claim for user role (used in role-based auth)
            new Claim("CustomerId", id+"")
            };



            // Create a symmetric security key using the secret key from configuration
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));



            // Define signing credentials using the key and the HMAC-SHA256 algorithm
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);



            // Create the JWT token object with issuer, audience, claims, expiry time, and credentials
            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"], // Token issuer (who created it)
                audience: _config["Jwt:Audience"], // Token audience (who it's meant for)
                claims: claims, // Attach the user's claims (identity info) — this is the payload part of JWT
                expires: DateTime.Now.AddMinutes(double.Parse(_config["Jwt:ExpiresInMinutes"])), // Token expiry time
                signingCredentials: creds // Attach the signing credentials to prevent tampering — this generates the signature part of JWT
            );



            // Convert the token object into a string and return it
            // The resulting JWT string consists of three parts separated by dots:
            // 1. Header (includes algorithm info)
            // 2. Payload (user claims like username, role, issuer, etc.)
            // 3. Signature (used to verify that the token is untampered)
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
