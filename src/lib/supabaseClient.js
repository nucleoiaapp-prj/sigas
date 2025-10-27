// lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rcmxhipkvyyjhblphwhh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjbXhoaXBrdnl5amhibHBod2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3NTg5NjAsImV4cCI6MjA3NDMzNDk2MH0.dg73i1EDoEkm03wdWJWVFcr3SMk4sYIdbx8fS7DqFIQ';

export const supabase = createClient(supabaseUrl, supabaseKey);
