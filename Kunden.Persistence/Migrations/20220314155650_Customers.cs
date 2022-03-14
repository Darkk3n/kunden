using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kunden.Persistence.Migrations
{
    public partial class Customers : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Customers",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "TEXT", nullable: false),
                    INE = table.Column<string>(type: "TEXT", nullable: true),
                    CURP = table.Column<string>(type: "TEXT", nullable: true),
                    RFC = table.Column<string>(type: "TEXT", nullable: true),
                    FirstName = table.Column<string>(type: "TEXT", nullable: true),
                    LastName = table.Column<string>(type: "TEXT", nullable: true),
                    BornDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    ActiveFlag = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Customers", x => x.IRN);
                });

            migrationBuilder.CreateTable(
                name: "CustomerAdress",
                columns: table => new
                {
                    IRN = table.Column<Guid>(type: "TEXT", nullable: false),
                    CustomerIRN = table.Column<Guid>(type: "TEXT", nullable: false),
                    Address1 = table.Column<string>(type: "TEXT", nullable: true),
                    Address2 = table.Column<string>(type: "TEXT", nullable: true),
                    Address3 = table.Column<string>(type: "TEXT", nullable: true),
                    City = table.Column<string>(type: "TEXT", nullable: true),
                    State = table.Column<string>(type: "TEXT", nullable: true),
                    PostalCode = table.Column<string>(type: "TEXT", nullable: true)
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

            migrationBuilder.CreateIndex(
                name: "IX_CustomerAdress_CustomerIRN",
                table: "CustomerAdress",
                column: "CustomerIRN");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CustomerAdress");

            migrationBuilder.DropTable(
                name: "Customers");
        }
    }
}
