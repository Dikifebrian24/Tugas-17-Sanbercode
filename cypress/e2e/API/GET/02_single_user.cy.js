describe("Reqres API - Single User (Resource)", () => {
  it("Should return single resource with correct properties", () => {
    cy.request("GET", "/api/users/2").then((response) => {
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
      expect(response.body).to.have.property("_meta");
      expect(response.body._meta).to.have.property("powered_by");
      expect(response.body._meta).to.have.property("upgrade_url");
      expect(response.body._meta).to.have.property("docs_url");
      expect(response.body._meta).to.have.property("message");
      cy.log(JSON.stringify(response.body.support));
      cy.log(JSON.stringify(response.body._meta));
    });
  });
});
