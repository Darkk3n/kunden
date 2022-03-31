using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kunden.Persistence.Migrations
{
    public partial class SeedData : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("42d0e6ce-925a-4bf9-a2a3-0f6ace3d9a52"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IRPQ93", "Jane", "017486728", "Doe", "IRPQ93" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("c8b69e4f-bd20-417a-b9ad-0d2d1af5e196"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "MORM90", "Bill", "07736748", "Johnson", "MORM90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("cc062bfe-de59-4aba-9f81-451876196e07"), true, new DateTime(2022, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GORF90", "William", "02845820940", "Shakespeare", "GORF90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("d1887d84-a092-43bf-82f7-611ae6bc7e61"), true, new DateTime(2022, 2, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Steve", "0456859203", "Jobs", "AURG88" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("d8c99696-fac9-452b-ab08-540c138c45b3"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IAZO19", "John", "0284939", "Doe", "IAZO19" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("ed866b50-de1c-4ade-90f7-49eaddb4dd9f"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Bill", "05739583", "Gates", "AURG88" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("f2416277-6e68-495f-a9d2-976ba89085e4"), true, new DateTime(2022, 3, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GAHY90", "Porfirio", "019848939", "Diaz", "GAHY90" });
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("42d0e6ce-925a-4bf9-a2a3-0f6ace3d9a52"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("c8b69e4f-bd20-417a-b9ad-0d2d1af5e196"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("cc062bfe-de59-4aba-9f81-451876196e07"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("d1887d84-a092-43bf-82f7-611ae6bc7e61"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("d8c99696-fac9-452b-ab08-540c138c45b3"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("ed866b50-de1c-4ade-90f7-49eaddb4dd9f"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("f2416277-6e68-495f-a9d2-976ba89085e4"));
        }
    }
}
