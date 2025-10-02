describe("Reqres API - POST Register Unsuccessful", () => {
  it("should fail to register without password", () => {
    cy.request({
      method: "POST",
      url: "/api/register",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        email: "sydney@fife",
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body).to.have.property("error", "Missing password");
    });
  });
});
