// "Locations" column: one address block per office.
export function FooterLocations({ offices, classes }) {
  return (
    <div className={classes.locations}>
      <h5 className={classes.locationsHeading}>Locations</h5>
      {offices.map((office) => (
        <address key={office.id} className={classes.address}>
          <b className={classes.addressName}>{office.name}</b>
          {office.address}
        </address>
      ))}
    </div>
  );
}
