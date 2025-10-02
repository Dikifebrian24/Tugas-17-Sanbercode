describe("Reqres API - PUT Update User", () => {
  it("should update an existing user", () => {
    cy.request({
      method: "PUT",
      url: "/api/users/2",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        name: "morpheus",
        job: "zion resident",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("name", "morpheus");
      expect(response.body).to.have.property("job", "zion resident");
      expect(response.body).to.have.property("updatedAt");
    });
  });
});
