import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://sklcxrigunodggqrdcce.supabase.co"
const supabaseKey = "sb_publishable_PcKT87qPaGFDCMYMchwa2Q_A_D77Dyc"
export const supabase = createClient(supabaseUrl, supabaseKey)