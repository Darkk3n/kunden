using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kunden.Persistence.Migrations
{
    public partial class SeedCustomers : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("325bf4a8-8ffb-4017-ad49-2a697f5e8e87"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Bill", "05739583", "Gates", "AURG88" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("673ce7f2-1d3f-413f-9a16-99d3e4bef052"), true, new DateTime(2022, 2, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Steve", "0456859203", "Jobs", "AURG88" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("9324963b-86f7-402d-9e51-a7cc6bf0efc3"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "MORM90", "Bill", "07736748", "Johnson", "MORM90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("93756970-d573-4c39-9452-d5205fcf6cfa"), true, new DateTime(2022, 3, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GAHY90", "Porfirio", "019848939", "Diaz", "GAHY90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("b4cf77cb-489b-4a4d-a768-cbc7e4d62873"), true, new DateTime(2022, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GORF90", "William", "02845820940", "Shakespeare", "GORF90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("cb3bfb3d-bdff-4203-977d-4dde3bd55571"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IRPQ93", "Jane", "017486728", "Doe", "IRPQ93" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("fa355c07-b2a6-407b-b289-f60fecbc84fe"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IAZO19", "Jonh", "0284939", "Doe", "IAZO19" });
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("325bf4a8-8ffb-4017-ad49-2a697f5e8e87"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("673ce7f2-1d3f-413f-9a16-99d3e4bef052"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("9324963b-86f7-402d-9e51-a7cc6bf0efc3"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("93756970-d573-4c39-9452-d5205fcf6cfa"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("b4cf77cb-489b-4a4d-a768-cbc7e4d62873"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("cb3bfb3d-bdff-4203-977d-4dde3bd55571"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("fa355c07-b2a6-407b-b289-f60fecbc84fe"));
        }
    }
}
