import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://yygqoeuswiqiervlwzdv.supabase.co"
const supabaseKey = "sb_publishable__nAD8whzSFUuNhOEZYjRsg_TVpxH2ih"

export const supabase = createClient(supabaseUrl, supabaseKey)