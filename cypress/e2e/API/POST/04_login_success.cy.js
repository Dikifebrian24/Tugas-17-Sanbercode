describe("Reqres API - POST Login Successful", () => {
  it("should login a user successfully", () => {
    cy.request({
      method: "POST",
      url: "/api/login",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        email: "eve.holt@reqres.in",
        password: "cityslicka",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
    });
  });
});
