using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kunden.Persistence.Migrations
{
    public partial class CustomerRates : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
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

            migrationBuilder.CreateTable(
                name: "CustomerRate",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "TEXT", nullable: false),
                    CustomerIRN = table.Column<Guid>(type: "TEXT", nullable: false),
                    EventDate = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Rate = table.Column<decimal>(type: "TEXT", nullable: false),
                    Comments = table.Column<string>(type: "TEXT", maxLength: 255, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CustomerRate", x => x.IRN);
                    table.ForeignKey(
                        name: "FK_CustomerRate_Customers_CustomerIRN",
                        column: x => x.CustomerIRN,
                        principalTable: "Customers",
                        principalColumn: "IRN",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("321f12c7-3e1e-498f-90a6-7fbe96befed0"), true, new DateTime(2022, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GORF90", "William", "02845820940", "Shakespeare", "GORF90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("5f100fc1-f3d1-4758-819f-89ff38b55dec"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "MORM90", "Bill", "07736748", "Johnson", "MORM90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("60263589-89ec-42e3-9292-307c4f975852"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IRPQ93", "Jane", "017486728", "Doe", "IRPQ93" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("614802d3-28a5-4771-997e-2c2229a5f047"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IAZO19", "John", "0284939", "Doe", "IAZO19" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("73bf3a39-c13c-4221-bf4d-a285a76c50ee"), true, new DateTime(2022, 3, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GAHY90", "Porfirio", "019848939", "Diaz", "GAHY90" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("b5d0033d-c1cf-4304-8de6-01cf0d2c1788"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Bill", "05739583", "Gates", "AURG88" });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "IRN", "ActiveFlag", "BornDate", "CURP", "FirstName", "INE", "LastName", "RFC" },
                values: new object[] { new Guid("c119827c-29ea-4785-805c-26c5fa91a2c9"), true, new DateTime(2022, 2, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Steve", "0456859203", "Jobs", "AURG88" });

            migrationBuilder.CreateIndex(
                name: "IX_CustomerRate_CustomerIRN",
                table: "CustomerRate",
                column: "CustomerIRN");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CustomerRate");

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("321f12c7-3e1e-498f-90a6-7fbe96befed0"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("5f100fc1-f3d1-4758-819f-89ff38b55dec"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("60263589-89ec-42e3-9292-307c4f975852"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("614802d3-28a5-4771-997e-2c2229a5f047"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("73bf3a39-c13c-4221-bf4d-a285a76c50ee"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("b5d0033d-c1cf-4304-8de6-01cf0d2c1788"));

            migrationBuilder.DeleteData(
                table: "Customers",
                keyColumn: "IRN",
                keyValue: new Guid("c119827c-29ea-4785-805c-26c5fa91a2c9"));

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
    }
}
