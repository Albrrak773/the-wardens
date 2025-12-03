// This is a script to initialize Supabase storage buckets
// You can run this manually using the Supabase dashboard or CLI

/*
Steps to set up Supabase storage:

1. Go to your Supabase project dashboard
2. Navigate to Storage in the sidebar
3. Create a new bucket called "user-uploads"
4. Set the bucket to public (or adjust permissions as needed)
5. Create RLS policies for the bucket:

For the "user-uploads" bucket:

- Allow authenticated users to upload files to their own folder:
  CREATE POLICY "Users can upload their own files" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'user-uploads' AND (storage.foldername(name))[1] = auth.uid()::text);

- Allow authenticated users to update their own files:
  CREATE POLICY "Users can update their own files" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'user-uploads' AND (storage.foldername(name))[1] = auth.uid()::text);

- Allow anyone to read files:
  CREATE POLICY "Anyone can view files" ON storage.objects
  FOR SELECT USING (bucket_id = 'user-uploads');

- Allow authenticated users to delete their own files:
  CREATE POLICY "Users can delete their own files" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'user-uploads' AND (storage.foldername(name))[1] = auth.uid()::text);
*/
