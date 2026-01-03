using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class Category
{
    public int Id { get; set; }

    public string? Categoryname { get; set; }

    public DateTime CreatedDate { get; set; }

    public DateTime ModifiedDate { get; set; }

    public virtual ICollection<Product> Products { get; set; } = new List<Product>();
}
