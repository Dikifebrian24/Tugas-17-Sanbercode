describe("Reqres API - GET Single Resource", () => {
  it("should return a single resource", () => {
    cy.request({
      method: "GET",
      url: "/api/unknown/2",
      headers: {
        "x-api-key": Cypress.env("apiKey"),
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("data");
      expect(response.body.data).to.have.property("id", 2);
      expect(response.body.data).to.have.property("name");
      expect(response.body.data).to.have.property("year");
      expect(response.body.data).to.have.property("color");
      expect(response.body.data).to.have.property("pantone_value");

      expect(response.body).to.have.property("support");
      expect(response.body.support).to.have.property("url");
      expect(response.body.support).to.have.property("text");
    });
  });
});
