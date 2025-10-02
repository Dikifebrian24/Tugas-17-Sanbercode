describe("Reqres API - POST Create User", () => {
  it("should create a new user", () => {
    cy.request({
      method: "POST",
      url: "/api/users",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        name: "morpheus",
        job: "leader",
      },
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property("name", "morpheus");
      expect(response.body).to.have.property("job", "leader");
      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("createdAt");
    });
  });
});
