using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Kunden.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Customers",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "uuid", nullable: false),
                    INE = table.Column<string>(type: "text", nullable: true),
                    CURP = table.Column<string>(type: "text", nullable: true),
                    RFC = table.Column<string>(type: "text", nullable: true),
                    FirstName = table.Column<string>(type: "text", nullable: true),
                    LastName = table.Column<string>(type: "text", nullable: true),
                    BornDate = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    ActiveFlag = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Customers", x => x.IRN);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "uuid", nullable: false),
                    FirstName = table.Column<string>(type: "text", nullable: true),
                    LastName = table.Column<string>(type: "text", nullable: true),
                    Email = table.Column<string>(type: "text", nullable: true),
                    BornDate = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    Sex = table.Column<int>(type: "integer", nullable: false),
                    PasswordHash = table.Column<byte[]>(type: "bytea", nullable: true),
                    PasswordSalt = table.Column<byte[]>(type: "bytea", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.IRN);
                });

            migrationBuilder.CreateTable(
                name: "CustomerAdress",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "uuid", nullable: false),
                    CustomerIRN = table.Column<Guid>(type: "uuid", nullable: false),
                    Address1 = table.Column<string>(type: "text", nullable: true),
                    Address2 = table.Column<string>(type: "text", nullable: true),
                    Address3 = table.Column<string>(type: "text", nullable: true),
                    City = table.Column<string>(type: "text", nullable: true),
                    State = table.Column<string>(type: "text", nullable: true),
                    PostalCode = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CustomerAdress", x => x.IRN);
                    table.ForeignKey(
                        name: "FK_CustomerAdress_Customers_CustomerIRN",
                        column: x => x.CustomerIRN,
                        principalTable: "Customers",
                        principalColumn: "IRN",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CustomerRate",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "uuid", nullable: false),
                    CustomerIRN = table.Column<Guid>(type: "uuid", nullable: false),
                    EventDate = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    Rate = table.Column<decimal>(type: "decimal", nullable: false),
                    Comments = table.Column<string>(type: "character varying(255)", maxLength: 255, nullable: true)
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
                values: new object[,]
                {
                    { new Guid("00000000-0000-0000-0000-000000000001"), true, new DateTime(2022, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GORF90", "William", "02845820940", "Shakespeare", "GORF90" },
                    { new Guid("00000000-0000-0000-0000-000000000002"), true, new DateTime(2022, 2, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Steve", "0456859203", "Jobs", "AURG88" },
                    { new Guid("00000000-0000-0000-0000-000000000003"), true, new DateTime(2022, 3, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "GAHY90", "Porfirio", "019848939", "Diaz", "GAHY90" },
                    { new Guid("00000000-0000-0000-0000-000000000004"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "AURG88", "Bill", "05739583", "Gates", "AURG88" },
                    { new Guid("00000000-0000-0000-0000-000000000005"), true, new DateTime(2022, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "MORM90", "Bill", "07736748", "Johnson", "MORM90" },
                    { new Guid("00000000-0000-0000-0000-000000000006"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IAZO19", "John", "0284939", "Doe", "IAZO19" },
                    { new Guid("00000000-0000-0000-0000-000000000007"), true, new DateTime(2022, 5, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "IRPQ93", "Jane", "017486728", "Doe", "IRPQ93" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_CustomerAdress_CustomerIRN",
                table: "CustomerAdress",
                column: "CustomerIRN");

            migrationBuilder.CreateIndex(
                name: "IX_CustomerRate_CustomerIRN",
                table: "CustomerRate",
                column: "CustomerIRN");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CustomerAdress");

            migrationBuilder.DropTable(
                name: "CustomerRate");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropTable(
                name: "Customers");
        }
    }
}
