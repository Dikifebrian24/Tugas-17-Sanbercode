describe("Reqres API - Register User", () => {
  it("should register successfully", () => {
    cy.request({
      method: "POST",
      url: "/api/register",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        email: "eve.holt@reqres.in",
        password: "pistol",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("token");
    });
  });
});
