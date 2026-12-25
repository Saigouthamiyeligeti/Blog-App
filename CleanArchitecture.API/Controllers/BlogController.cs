using Microsoft.AspNetCore.Authorization;
using CleanArchitecture.Application.Services;
using CleanArchitecture.Domain.Entities;
//using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CleanArchitecture.API.Controllers
{
    //[Authorize]

    [AllowAnonymous]
    [Route("api/[controller]")]
    [ApiController]
    public class BlogController : ControllerBase
    {
        private readonly IBlogService _blogservice;

        public BlogController(IBlogService blogService) 
        {
            _blogservice = blogService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var blogs = await _blogservice.GetAllAsync();
            return Ok(blogs);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var blog = await _blogservice.GetByIdAsync(id);
            if (blog == null)
            {
                return NotFound();
            }
            return Ok(blog);
        }

        [HttpPost]
        public async Task<IActionResult> Create(Blog blog )
        {
            var createdBlog = await _blogservice.CreateAsync(blog);
            return CreatedAtAction(nameof(GetById),new { id = createdBlog.Id }, createdBlog);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Blog updateBlog)
        {
            int existingBlog = await _blogservice.UpdateAsync(id, updateBlog);
            if (existingBlog == 0)
            {
                return BadRequest();
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            int blog = await _blogservice.DeleteAsync(id);
            if(blog == 0)
            {
                return BadRequest();
            }
            return NoContent();
        }
    }
}
