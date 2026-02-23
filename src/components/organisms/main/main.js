import { LitElement, html, css, unsafeCSS } from "lit";
import styles from "./main.scss?inline";
import "../../molecules/card/card.js";

export class MyMain extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  render() {
    return html`
      <nav class="main">
        <ul class="main__menu--top">
          <li>
            <my-card
              variant="listing"
              heading="Adult care and health"
              description="Day care centres, carers, disabilities, care at home, mental health support."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Benefits and money"
              description="Benefit help and advice, cost of living support, housing benefits and other grants."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Bins and recycling"
              description="Collection days, what goes in your bins, recycling centres."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Business and licensing"
              description="Business rates, business property and support, applying for licenses."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Children, young people and families"
              description="Nurseries, child protection, fostering, adoption, youth services."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Community and neighbourhood issues"
              description="Street care and cleaning, anti-social behaviour, community councils, environment."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Council tax"
              description="Pay your council tax, bands and charges, council tax reductions, discounts and exemptions."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Education, schools and adult learning"
              description="School meals, term dates and holidays, apply for a school place, adult learning courses."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Housing"
              description="Council housing, find a home, private housing."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Jobs"
              description="Council jobs, employment support, apprenticeships, volunteering."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Parking, roads and transport"
              description="Parking permits, car parks, parking fines, roadworks, potholes, grit bins, flooding."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Parks, libraries and culture"
              description="Park facilities and opening times, your local library, events."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Planning and land"
              description="Planning permission, building regulations, conservation areas, regeneration."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Registrations"
              description="Birth, marriage, civil partnership, citizenship, death."
            ></my-card>
          </li>
        </ul>
        <ul class="main__menu--bottom">
          <li>
            <my-card
              variant="listing"
              heading="About HSCP"
              description="Renfrewshire Health and Social Care Partnership supports people's health, wellbeing, and independence."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Council and elections"
              description="Councillors, council structure and boards, strategies and policies, partnerships, voting, consultations, news."
            ></my-card>
          </li>
          <li>
            <my-card
              variant="listing"
              heading="Staff info"
              description="Staff news, staff stories, working at the council, employee wellbeing."
            ></my-card>
          </li>
        </ul>
      </nav>
    `;
  }
}

customElements.define("my-main", MyMain);
