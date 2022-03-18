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
                values: new object[] { new Guid("231f78ed-5e97-46f7-920a-d588c7d253e9"), true, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), null, "Porfirio", null, "Diaz", null });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("79158f0f-6684-44e8-b45a-55169945dbb1"), true, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), null, "Steve", null, "Jobs", null });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("b48f5492-f163-49e4-9101-83981bbf2f0d"), true, new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), null, "William", null, "Shakespeare", null });
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("231f78ed-5e97-46f7-920a-d588c7d253e9"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("79158f0f-6684-44e8-b45a-55169945dbb1"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("b48f5492-f163-49e4-9101-83981bbf2f0d"));
        }
    }
}
