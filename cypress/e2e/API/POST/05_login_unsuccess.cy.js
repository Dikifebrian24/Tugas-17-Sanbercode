describe("Reqres API - POST Login Unsuccessful", () => {
  it("should fail to login without password", () => {
    cy.request({
      method: "POST",
      url: "/api/login",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        email: "peter@klaven",
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
      expect(response.body).to.have.property("error", "Missing password");
    });
  });
});
