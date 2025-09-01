# Row Level Security (RLS) Setup Guide

This guide will help you set up Row Level Security for your Supabase tables to ensure users can only access their own data.

## What is RLS?

Row Level Security (RLS) is a security feature that restricts which rows users can see, insert, update, or delete in database tables. It's essential for multi-tenant applications where users should only access their own data.

## Current RLS Setup

Your project already has RLS policies configured for the `calls` table. Here's what's set up:

### RLS Policies for `calls` table:

1. **SELECT Policy**: Users can only view their own calls
2. **INSERT Policy**: Users can only insert calls with their own user_id
3. **UPDATE Policy**: Users can only update their own calls
4. **DELETE Policy**: Users can only delete their own calls

## How to Apply RLS to Your Database

### Option 1: Run the Migration (Recommended)

1. **Generate the migration** (if you haven't already):

   ```bash
   npm run db:generate
   ```

2. **Apply the migration**:
   ```bash
   npm run db:migrate
   ```

### Option 2: Manual SQL Execution

If you prefer to run the SQL manually in Supabase:

1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Run the contents of `drizzle/0003_setup_rls_policies.sql`

### Option 3: Use the Setup Script

You can also run the complete setup script:

```bash
# Copy the contents of scripts/setup-db.sql and run it in Supabase SQL Editor
```

## Verifying RLS is Working

### 1. Check RLS Status

In Supabase SQL Editor, run:

```sql
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE tablename = 'calls';
```

You should see `rowsecurity = true` for the calls table.

### 2. Check Policies

View existing policies:

```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE tablename = 'calls';
```

### 3. Test RLS Functionality

1. **Create a test user** in Supabase Auth
2. **Insert a call** with that user's ID
3. **Switch to a different user** and try to access the call
4. **Verify** that users can only see their own calls

## How RLS Works in Your App

### 1. Authentication Context

RLS policies use `auth.uid()` to identify the current user. This function returns the UUID of the authenticated user.

### 2. Policy Enforcement

- **SELECT**: `auth.uid() = user_id` ensures users only see their own calls
- **INSERT**: `auth.uid() = user_id` ensures users can only create calls for themselves
- **UPDATE**: `auth.uid() = user_id` ensures users can only modify their own calls
- **DELETE**: `auth.uid() = user_id` ensures users can only delete their own calls

### 3. Automatic Timestamps

The setup includes a trigger that automatically updates the `updated_at` column whenever a call is modified.

## Adding RLS to New Tables

When you add new tables, follow this pattern:

```sql
-- Enable RLS
ALTER TABLE your_table ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own records" ON your_table
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own records" ON your_table
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own records" ON your_table
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own records" ON your_table
  FOR DELETE USING (auth.uid() = user_id);
```

## Common RLS Patterns

### 1. User-Owned Data (Current Pattern)

```sql
auth.uid() = user_id
```

### 2. Organization-Based Access

```sql
auth.uid() IN (
  SELECT user_id FROM organization_members
  WHERE organization_id = your_table.organization_id
)
```

### 3. Public Read, Authenticated Write

```sql
-- For SELECT (public read)
FOR SELECT USING (true);

-- For INSERT/UPDATE/DELETE (authenticated users only)
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
```

## Troubleshooting

### RLS Not Working?

1. **Check if RLS is enabled**:

   ```sql
   SELECT schemaname, tablename, rowsecurity
   FROM pg_tables
   WHERE tablename = 'calls';
   ```

2. **Verify policies exist**:

   ```sql
   SELECT * FROM pg_policies WHERE tablename = 'calls';
   ```

3. **Check user authentication**:

   ```sql
   SELECT auth.uid(); -- Should return a UUID when authenticated
   ```

4. **Test with authenticated user**:
   Make sure you're testing with a properly authenticated user, not an anonymous user.

### Common Issues

1. **Anonymous access**: RLS blocks all access for unauthenticated users
2. **Missing policies**: If no policies exist, RLS blocks all access
3. **Policy syntax errors**: Check SQL syntax in your policies
4. **User context**: Ensure `auth.uid()` returns the expected value

## Security Best Practices

1. **Always enable RLS** on tables containing user data
2. **Test policies thoroughly** before deploying to production
3. **Use least privilege principle** - only grant necessary access
4. **Regularly audit policies** to ensure they meet security requirements
5. **Monitor access patterns** to detect potential security issues

## Next Steps

1. Apply the RLS migration to your database
2. Test the policies with different user accounts
3. Consider adding RLS to any new tables you create
4. Set up monitoring to track policy effectiveness

## Resources

- [Supabase RLS Documentation](https://supabase.com/docs/guides/auth/row-level-security)
- [PostgreSQL RLS Documentation](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)


