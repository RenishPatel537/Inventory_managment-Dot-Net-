using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class PurchaseDetail
{
    public int Id { get; set; }

    public int? Productid { get; set; }

    public int? Supplierid { get; set; }

    public int? Purchaseid { get; set; }

    public DateOnly? Purchasedate { get; set; }

    public int? Quantity { get; set; }

    public decimal? Unitcost { get; set; }

    public virtual Product? Product { get; set; }

    public virtual Purchase? Purchase { get; set; }

    public virtual Supplier? Supplier { get; set; }
}
