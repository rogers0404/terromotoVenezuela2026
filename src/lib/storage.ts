import { supabase } from './supabase'

export async function uploadImage(file: File, bucket: string, path: string): Promise<string> {
  const ext = file.name.split('.').pop()
  const fileName = `${path}/${Date.now()}.${ext}`

  const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
    cacheControl: '3600',
    upsert: false,
  })

  if (error) throw error

  const { data } = supabase.storage.from(bucket).getPublicUrl(fileName)
  return data.publicUrl
}

export async function uploadMultipleImages(
  files: File[],
  bucket: string,
  basePath: string
): Promise<string[]> {
  return Promise.all(files.map((f) => uploadImage(f, bucket, basePath)))
}

export function getImageUrl(bucket: string, path: string): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}
