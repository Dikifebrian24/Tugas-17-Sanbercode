describe("Reqres API - DELETE User", () => {
  it("should delete a user", () => {
    cy.request({
      method: "DELETE",
      url: "/api/users/2",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
    }).then((response) => {
      expect(response.status).to.eq(204);
      expect(response.body).to.be.empty;
    });
  });
});
