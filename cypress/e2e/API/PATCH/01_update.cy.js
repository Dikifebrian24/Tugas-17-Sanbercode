describe("Reqres API - PATCH Update User", () => {
  it("should partially update a user", () => {
    cy.request({
      method: "PATCH",
      url: "/api/users/2",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      body: {
        job: "rebel",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("job", "rebel");
      expect(response.body).to.have.property("updatedAt");
    });
  });
});
