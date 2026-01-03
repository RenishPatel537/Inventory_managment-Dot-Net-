using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class SalesDetail
{
    public int Id { get; set; }

    public int? Salesid { get; set; }

    public int? Productid { get; set; }

    public int? Quantity { get; set; }

    public decimal? UnitPrice { get; set; }

    public decimal? TotalPrice { get; set; }

    public virtual Product? Product { get; set; }

    public virtual Sale? Sales { get; set; }
}
