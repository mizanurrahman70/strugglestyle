import { formatPath } from '@strugglestyle/sections';
import { BooleanField } from './BooleanField';
import { GroupField } from './GroupField';
import { ImageField } from './ImageField';
import { LinesField } from './LinesField';
import { LinkField } from './LinkField';
import { NumberField } from './NumberField';
import { RepeaterField } from './RepeaterField';
import { SelectField } from './SelectField';
import { TextField } from './TextField';

const BY_KIND = {
  text: TextField,
  textarea: TextField,
  rich: TextField,
  number: NumberField,
  boolean: BooleanField,
  select: SelectField,
  link: LinkField,
  image: ImageField,
  lines: LinesField,
  repeater: RepeaterField,
  group: GroupField,
};

// Picks the editor for a field's kind. `errors` maps a field path such as `slides[2].titleLines` to its message.
export function FieldRenderer({ path, errors, ...rest }) {
  const Component = BY_KIND[rest.field.kind];
  return <Component {...rest} path={path} errors={errors} error={errors[formatPath(path)]} />;
}
