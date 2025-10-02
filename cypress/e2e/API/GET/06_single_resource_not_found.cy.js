describe("Reqres API - GET Single Resource Not Found", () => {
  it("should return 404 when resource not found", () => {
    cy.request({
      method: "GET",
      url: "/api/unknown/23",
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
