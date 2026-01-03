using AutoMapper;
using Inventory_Project.DTOs.Category;
using Inventory_Project.DTOs.Product;
using Inventory_Project.DTOs.Purchase;
using Inventory_Project.DTOs.Supplier;
using Inventory_Project.DTOs;
using Inventory_Project.Models;
using Inventory_Project.DTOs.sale;
using Inventory_Project.DTOs.User;
using Inventory_Project.DTOs.Dashboard;
using Inventory_Project.DTOs.Bill;

namespace Inventory_Project.Mappings
{
    public class AutoMapperProfile : Profile
    {
        public AutoMapperProfile()
        {
            //CreateMap<Source,Destination>();

            //Product
            CreateMap<ProductCreateDto, Product>();
            CreateMap<Product, ProductReadDto>();
            CreateMap<Product, LowStock>();

            // Category
            CreateMap<CategoryCreateDto, Category>();
            CreateMap<Category, CategoryReadDto>();

            // Supplier
            CreateMap<SupplierCreateDto, Supplier>();
            CreateMap<Supplier, SupplierReadDto>();

            // Purchase
            CreateMap<PurchaseCreateDto, Purchase>();
            CreateMap<Purchase, PurchaseReadDto>();
            CreateMap<PurchaseDetailCreateDto, PurchaseDetail>();
            CreateMap<PurchaseDetail, PurchaseDetailReadDto>();
            CreateMap<PurchaseDetailReadDto, PurchaseDetail>();


            // PurchaseDetail
            //CreateMap<PurchaseDetailCreateDto, PurchaseDetail>();

            //Sales
            CreateMap<SaleCreateDto, Sale>();
            CreateMap<Sale, SaleReadDto>();



            //Bill
            CreateMap<Item, SalesDetail>();

            // SalesDetail
            //CreateMap<SalesDetailCreateDto, SalesDetail>();

            // StockLedger
            //CreateMap<StockLedgerCreateDto, StockLedger>();

            // TransactionType
            //CreateMap<TransactionTypeCreateDto, TransactionType>();


            //User
            CreateMap<User, UserReadDto>();
            CreateMap<UserCreateDto, User>();
        }
    }
}
