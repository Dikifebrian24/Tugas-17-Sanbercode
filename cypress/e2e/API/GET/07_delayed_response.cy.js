describe("Reqres API - GET Delayed Response", () => {
  it("should return delayed list of users", () => {
    cy.request({
      method: "GET",
      url: "/api/users?delay=3",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("data");
      expect(response.body.data).to.be.an("array");
      expect(response.body.data.length).to.be.above(0);
    });
  });
});
