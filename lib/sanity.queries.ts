import groq from 'groq'

export const HOME_QUERY = groq`*[_type=='homePage'][0]{title,intro}`
export const ABOUT_QUERY = groq`*[_type=='aboutPage'][0]{title,body,employees[]-> {_id,name,role,bio}}`
export const REDAKSJONEN_QUERY = groq`*[_type=='redaksjonenPage'][0]{title,medlemmer[]{_key,name,role}}`
export const VEDTEKTER_QUERY = groq`*[_type=='vedtekterPage'][0]{title,lastUpdated,body}`
export const INTERN_QUERY = groq`*[_type=='internPage'][0]{title,body,image,contactEmail,contactEmailLabel}`
export const PROJECTS_QUERY = groq`*[_type=='project']|order(_createdAt desc){_id,title,description,slug}`
export const PROJECT_BY_SLUG_QUERY = groq`*[_type=='project' && slug.current == $slug][0]{_id,title,description,"slug": slug.current}`
export const FOOTER_QUERY = groq`*[_type=='footer'][0]{copyright,facebookUrl,instagramUrl,links}`
