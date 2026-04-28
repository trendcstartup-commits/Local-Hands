import { supabase } from '../lib/supabase';

export interface UserProfile {
  id?: string;
  user_type: 'worker' | 'customer';
  phone_number: string;
  name: string;
  avatar_url?: string;
  aadhar_number?: string;
  location?: string;
  district?: string;
  taluk?: string;
  village?: string;
  skills?: string[];
  custom_skill?: string;
  experience?: string;
  bio?: string;
  base_fee?: string;
  pan_voter_id?: string;
  created_at?: string;
}

export interface JobRequest {
  id?: string;
  client_phone: string;
  worker_phone: string;
  service_type: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  price?: string;
  location?: string;
  created_at?: string;
}

export const saveProfile = async (profile: UserProfile) => {
  try {
    // We update if phone exists, otherwise insert
    const { data, error } = await supabase
      .from('profiles')
      .upsert(profile, { onConflict: 'phone_number' })
      .select();

    if (error) throw error;
    return data?.[0];
  } catch (error) {
    console.error('Error saving profile:', error);
    return null;
  }
};

export const updateProfile = async (phone: string, updates: Partial<UserProfile>) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('phone_number', phone)
      .select();

    if (error) throw error;
    return data?.[0];
  } catch (error) {
    console.error('Error updating profile:', error);
    return null;
  }
};

export const createJobRequest = async (request: JobRequest) => {
  try {
    const { data, error } = await supabase
      .from('job_requests')
      .insert(request)
      .select();
    if (error) throw error;
    return data?.[0];
  } catch (error) {
    console.error('Error creating job request:', error);
    return null;
  }
};

export const updateJobRequestStatus = async (id: string, status: JobRequest['status']) => {
  try {
    const { data, error } = await supabase
      .from('job_requests')
      .update({ status })
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  } catch (error) {
    console.error('Error updating job request:', error);
    return null;
  }
};

export const getJobRequestsForWorker = async (workerPhone: string) => {
  try {
    const { data, error } = await supabase
      .from('job_requests')
      .select('*')
      .eq('worker_phone', workerPhone)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching job requests:', error);
    return [];
  }
};

export const getJobRequestsForCustomer = async (clientPhone: string) => {
  try {
    const { data, error } = await supabase
      .from('job_requests')
      .select('*')
      .eq('client_phone', clientPhone)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching job requests for customer:', error);
    return [];
  }
};

export const getProfileByPhone = async (phone: string) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('phone_number', phone)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
};

export const getAllProfiles = async () => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching all profiles:', error);
    return [];
  }
};

export const getAllJobRequests = async () => {
  try {
    const { data, error } = await supabase
      .from('job_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching all job requests:', error);
    return [];
  }
};
