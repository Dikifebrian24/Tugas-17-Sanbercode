describe("Reqres API - GET Single User Not Found", () => {
  it("should return 404 when user not found", () => {
    cy.request({
      method: "GET",
      url: "/api/users/23",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body).to.deep.eq({});
    });
  });
});
