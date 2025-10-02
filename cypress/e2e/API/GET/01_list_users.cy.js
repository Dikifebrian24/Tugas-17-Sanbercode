describe("Reqres API - GET List Resources", () => {
  it("should return list of resources", () => {
    cy.request({
      method: "GET",
      url: "/api/unknown?page=2",
      headers: {
        "x-api-key": Cypress.env("X_API_KEY"),
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("page", 2);
      expect(response.body).to.have.property("per_page");
      expect(response.body).to.have.property("total");
      expect(response.body).to.have.property("total_pages");
      expect(response.body).to.have.property("data");
      expect(response.body).to.have.property("support");
      expect(response.body.data).to.be.an("array");
      expect(response.body.data.length).to.be.above(0);
      response.body.data.forEach((resource) => {
        expect(resource).to.have.property("id");
        expect(resource).to.have.property("name");
        expect(resource).to.have.property("year");
        expect(resource).to.have.property("color");
        expect(resource).to.have.property("pantone_value");
      });

      expect(response.body.support).to.have.property("url");
      expect(response.body.support).to.have.property("text");
    });
  });
});
