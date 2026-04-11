import { supabase } from './supabase'

export async function login({ email, password }) {

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })
    if (error) {
        throw error
    }
    return data
}


export async function getCurrentUser() {
    const {data: session, error} = await supabase.auth.getSession();
    if (!session.session) return null;
  
    // const {data, error} = await supabase.auth.getUser();
  
    if (error) throw new Error(error.message);
    return session.session?.user;
  }
  
export async function logout() {
    const {error} = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
}

export async function signup({ email, password, name, profilePic }) {
    const fileName = `dp-${name.split(' ').join('-')}-${Math.random().toString(36).substring(2, 15)}`;
    
    const {error: storageError} = await supabase.storage.from('profile_pic').upload(fileName, profilePic);
    if (storageError) throw new Error(storageError.message);
    const {data, error: authError} = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                name,
                profile_pic: `${supabase.supabaseUrl}/storage/v1/object/public/profile_pic/${fileName}`,
            },
        },
    })
    if (authError) throw new Error(authError.message);
    return data;
}