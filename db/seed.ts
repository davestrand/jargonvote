export async function seed(db: any) {
  // Fake data only. This seed runs locally; production databases
  // get reference data through migrations.
  // The db object in local dev doesn't support direct seeding in this version,
  // so we'll rely on the migration-based approach for now.
}
