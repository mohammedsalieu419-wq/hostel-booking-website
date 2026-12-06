import { supabase } from './supabase.js';

const hostelForm = document.getElementById('OwnerHostelForm');
console.log('Hostel form found:', hostelForm);
hostelForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    try {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            alert('Please sign in before submitting a hostel.');
            return;
        }

        const hostelData = {
            owner_id: user.id,
            hostel_name: document.getElementById('hostelName').value,
            location: document.getElementById('hostelLocation').value,
            annual_price: Number(document.getElementById('annualPrice').value),
            deposit_amount: Number(document.getElementById('depositAmount').value),
            number_of_rooms: Number(document.getElementById('numberOfRooms').value),
            description: document.getElementById('hostelDescription').value,
            status: 'pending'
        };

       const { data: savedHostel, error } = await supabase
    .from('hostels')
    .insert([hostelData])
    .select('id')
    .single();

        if (error) {
            throw error;
        }
// Upload hostel photos
const photoFiles = document.getElementById('hostelPhotos').files;

for (const file of photoFiles) {
    const filePath = `${user.id}/${savedHostel.id}/${Date.now()}-${file.name}`;

    const { error: photoError } = await supabase.storage
        .from('hostel-photos')
        .upload(filePath, file);

    if (photoError) throw photoError;

    const { error: mediaError } = await supabase
        .from('hostel_media')
        .insert([{
            hostel_id: savedHostel.id,
            owner_id: user.id,
            media_type: 'photo',
            file_path: filePath
        }]);

    if (mediaError) throw mediaError;
}
// Upload hostel videos
const videoFiles = document.getElementById('hostelVideos').files;

for (const file of videoFiles) {
    const filePath = `${user.id}/${savedHostel.id}/${Date.now()}-${file.name}`;

    const { error: videoError } = await supabase.storage
        .from('hostel-videos')
        .upload(filePath, file);

    if (videoError) throw videoError;

    const { error: mediaError } = await supabase
        .from('hostel_media')
        .insert([{
            hostel_id: savedHostel.id,
            owner_id: user.id,
            media_type: 'video',
            file_path: filePath
        }]);

    if (mediaError) throw mediaError;
}
        alert('Your hostel has been submitted for approval!');
        hostelForm.reset();

    } catch (error) {
        console.error('Hostel submission error:', error);
        alert('Could not submit hostel: ' + error.message);
    }
});