using System;
using System.Collections.Generic;

namespace Inventory_Project.Models;

public partial class Product
{
    public int Id { get; set; }

    public string? Name { get; set; }

    public int? Categoryid { get; set; }

    public decimal? Unitprice { get; set; }

    public int? Currentsock { get; set; }

    public int? ReorderLevel { get; set; }

    public string? Barcode { get; set; }

    public string? Image { get; set; }

    public string? Description { get; set; }

    public DateTime CreatedDate { get; set; }

    public DateTime ModifiedDate { get; set; }

    public decimal? Discount { get; set; }

    public virtual Category? Category { get; set; }

    public virtual ICollection<OrderDetail> OrderDetails { get; set; } = new List<OrderDetail>();

    public virtual ICollection<PurchaseDetail> PurchaseDetails { get; set; } = new List<PurchaseDetail>();

    public virtual ICollection<SalesDetail> SalesDetails { get; set; } = new List<SalesDetail>();

    public virtual ICollection<StockLedger> StockLedgers { get; set; } = new List<StockLedger>();
}
