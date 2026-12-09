import type { Schema, Struct } from '@strapi/strapi';

export interface AboutCeoFact extends Struct.ComponentSchema {
  collectionName: 'components_about_ceo_facts';
  info: {
    description: 'A year and what happened.';
    displayName: 'CEO fact';
    icon: 'calendar';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutJourneyStep extends Struct.ComponentSchema {
  collectionName: 'components_about_journey_steps';
  info: {
    description: 'One numbered step of the journey.';
    displayName: 'Journey step';
    icon: 'walk';
  };
  attributes: {
    number: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutLetterBlock extends Struct.ComponentSchema {
  collectionName: 'components_about_letter_blocks';
  info: {
    description: 'A paragraph or a pull-quote in the CEO letter.';
    displayName: 'Letter block';
    icon: 'feather';
  };
  attributes: {
    emphasis: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['paragraph', 'quote']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'paragraph'>;
  };
}

export interface FabricColour extends Struct.ComponentSchema {
  collectionName: 'components_fabric_colours';
  info: {
    description: 'A colour choice for a fabric.';
    displayName: 'Colour';
    icon: 'brush';
  };
  attributes: {
    backing: Schema.Attribute.String;
    colour: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_home_hero_slides';
  info: {
    description: 'One slide of the Home page slideshow.';
    displayName: 'Hero slide';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    mobileImage: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HomeProofStat extends Struct.ComponentSchema {
  collectionName: 'components_home_proof_stats';
  info: {
    description: 'One figure in the band under the hero.';
    displayName: 'Proof stat';
    icon: 'chartBubble';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<['sprout', 'globe', 'heart']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'sprout'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ManufacturingCertLogo extends Struct.ComponentSchema {
  collectionName: 'components_manufacturing_cert_logos';
  info: {
    description: 'A certificate logo shown on a factory card.';
    displayName: 'Certification logo';
    icon: 'medal';
  };
  attributes: {
    alt: Schema.Attribute.String & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    size: Schema.Attribute.Enumeration<['standard', 'wide', 'extraWide']> &
      Schema.Attribute.DefaultTo<'standard'>;
  };
}

export interface ManufacturingFactoryFigures extends Struct.ComponentSchema {
  collectionName: 'components_manufacturing_factory_figures';
  info: {
    description: 'One factory and its counting-up numbers.';
    displayName: 'Factory figures';
    icon: 'industry';
  };
  attributes: {
    figures: Schema.Attribute.Component<'manufacturing.figure', true>;
    kind: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ManufacturingFactoryNumber extends Struct.ComponentSchema {
  collectionName: 'components_manufacturing_factory_numbers';
  info: {
    description: 'A highlighted number for a factory.';
    displayName: 'Factory number';
    icon: 'hashtag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ManufacturingFigure extends Struct.ComponentSchema {
  collectionName: 'components_manufacturing_figures';
  info: {
    description: 'A number that counts up, e.g. 100K pieces per month.';
    displayName: 'Figure';
    icon: 'chartCircle';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    suffix: Schema.Attribute.String;
    text: Schema.Attribute.String;
    value: Schema.Attribute.Integer;
  };
}

export interface QuoteNextStep extends Struct.ComponentSchema {
  collectionName: 'components_quote_next_steps';
  info: {
    description: 'One step shown under "What happens next".';
    displayName: 'Next step';
    icon: 'arrowRight';
  };
  attributes: {
    text: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SettingsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_settings_social_links';
  info: {
    description: 'A social network and its page address.';
    displayName: 'Social link';
    icon: 'earth';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    network: Schema.Attribute.Enumeration<
      ['linkedin', 'instagram', 'facebook', 'x']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCheckLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_check_lines';
  info: {
    description: 'A tick-list line. The bold start is shown in bold, followed by the rest.';
    displayName: 'Check line';
    icon: 'check';
  };
  attributes: {
    bold: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.String;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    description: 'A heading, a short text and one button.';
    displayName: 'Call to action';
    icon: 'cursor';
  };
  attributes: {
    button: Schema.Attribute.String;
    href: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLabelValue extends Struct.ComponentSchema {
  collectionName: 'components_shared_label_values';
  info: {
    description: 'A pair such as "Established: 2023".';
    displayName: 'Label and value';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    description: 'A button or text link: what it says and where it goes.';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedRichTitle extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_titles';
  info: {
    description: 'A title where some words are highlighted.';
    displayName: 'Title with emphasis';
    icon: 'heading';
  };
  attributes: {
    emphasis: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSectionIntro extends Struct.ComponentSchema {
  collectionName: 'components_shared_section_intros';
  info: {
    description: 'A section heading with a short lead paragraph.';
    displayName: 'Section intro';
    icon: 'align-left';
  };
  attributes: {
    lead: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Title and description shown in Google results and when the page is shared.';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedTextItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_items';
  info: {
    description: 'A small heading with a line of text.';
    displayName: 'Text item';
    icon: 'file';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SustainabilityFocusLink extends Struct.ComponentSchema {
  collectionName: 'components_sustainability_focus_links';
  info: {
    description: 'A tile at the top that jumps to a section below.';
    displayName: 'Focus link';
    icon: 'link';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<['leaf', 'cloud', 'recycle', 'gauge']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'leaf'>;
    text: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SustainabilitySection extends Struct.ComponentSchema {
  collectionName: 'components_sustainability_sections';
  info: {
    description: 'A heading, text, tick list and picture.';
    displayName: 'Content section';
    icon: 'layout';
  };
  attributes: {
    checks: Schema.Attribute.Component<'shared.check-line', true>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    more: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.ceo-fact': AboutCeoFact;
      'about.journey-step': AboutJourneyStep;
      'about.letter-block': AboutLetterBlock;
      'fabric.colour': FabricColour;
      'home.hero-slide': HomeHeroSlide;
      'home.proof-stat': HomeProofStat;
      'manufacturing.cert-logo': ManufacturingCertLogo;
      'manufacturing.factory-figures': ManufacturingFactoryFigures;
      'manufacturing.factory-number': ManufacturingFactoryNumber;
      'manufacturing.figure': ManufacturingFigure;
      'quote.next-step': QuoteNextStep;
      'settings.social-link': SettingsSocialLink;
      'shared.check-line': SharedCheckLine;
      'shared.cta': SharedCta;
      'shared.label-value': SharedLabelValue;
      'shared.link': SharedLink;
      'shared.rich-title': SharedRichTitle;
      'shared.section-intro': SharedSectionIntro;
      'shared.seo': SharedSeo;
      'shared.text-item': SharedTextItem;
      'sustainability.focus-link': SustainabilityFocusLink;
      'sustainability.section': SustainabilitySection;
    }
  }
}
