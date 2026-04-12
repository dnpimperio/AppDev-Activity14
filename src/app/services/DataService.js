// Data Service - provides sample data
alumniApp.factory('DataService', [function() {
    
    // Sample notifications
    var notifications = [
        { 
            id: 1, 
            title: 'Event Reminder',
            description: 'AdDU Alumni Grand Homecoming 2026 is in 3 days! Don\'t forget to register.',
            date: new Date(2026, 3, 12, 1, 0),
            read: false,
            type: 'event'
        },
        { 
            id: 2, 
            title: 'Document Ready for Pickup',
            description: 'Your Transcript of Records is now ready for pickup at the Registrar\'s Office.',
            date: new Date(2026, 3, 12, 4, 0),
            read: false,
            type: 'document'
        },
        { 
            id: 3, 
            title: 'New Job Match',
            description: 'A new Senior Software Engineer position matches your profile at Tech Innovators',
            date: new Date(2026, 3, 11),
            read: false,
            type: 'job'
        },
        { 
            id: 4, 
            title: 'New Scholarship Program',
            description: 'AdDU announces ₱10M scholarship fund for STEM students. Learn more about',
            date: new Date(2026, 3, 11),
            read: true,
            type: 'scholarship'
        },
        { 
            id: 5, 
            title: 'Career Networking Mixer',
            description: 'Join us for an evening of professional networking on March 28. Register',
            date: new Date(2026, 3, 10),
            read: true,
            type: 'event'
        },
        { 
            id: 6, 
            title: 'Profile Milestone',
            description: 'You\'ve successfully added your first career milestone! Keep building your profile.',
            date: new Date(2026, 3, 9),
            read: true,
            type: 'profile'
        }
    ];
    
    // Sample news and updates
    var news = [
        { 
            id: 1, 
            title: 'AdDU Celebrates 75 Years of Excellence in Mindanao', 
            description: 'The university marks a historic milestone with a year-long celebration of service, faith,',
            category: 'University',
            categoryColor: '#3B82F6',
            date: new Date(2025, 1, 25),
            image: 'https://via.placeholder.com/300x200/2d5599/ffffff?text=AdDU+75+Years',
            featured: true
        },
        { 
            id: 2, 
            title: 'Alumni Startup Raises $2M in Series A Funding', 
            description: 'Tech startup founded by AdDU alumni secures major investment round.',
            category: 'Alumni',
            categoryColor: '#A855F7',
            date: new Date(2025, 1, 23),
            image: 'https://via.placeholder.com/300x200/7c3aed/ffffff?text=Startup+Funding',
            featured: true
        },
        { 
            id: 3, 
            title: 'AdDU Library Opens State-of-the-Art Digital', 
            description: 'New facility features latest technology for research and learning.',
            category: 'University',
            categoryColor: '#3B82F6',
            date: new Date(2025, 1, 10),
            image: 'https://via.placeholder.com/300x200/2d5599/ffffff?text=New+Library'
        },
        { 
            id: 4, 
            title: 'Campus Sustainability Initiative Reduces', 
            description: 'Green campus programs and environmental efforts show results.',
            category: 'University',
            categoryColor: '#3B82F6',
            date: new Date(2025, 0, 28),
            image: 'https://via.placeholder.com/300x200/2d5599/ffffff?text=Green+Campus'
        },
        { 
            id: 5, 
            title: 'Alumni Medical Mission Serves 2,000', 
            description: 'Healthcare professionals from AdDU provide medical services.',
            category: 'Alumni',
            categoryColor: '#A855F7',
            date: new Date(2025, 1, 8),
            image: 'https://via.placeholder.com/300x200/7c3aed/ffffff?text=Medical+Mission'
        },
        { 
            id: 6, 
            title: 'Class of 2000 Donates ₱5M for New Computer', 
            description: 'Silver jubilee batch honors commitment with significant donation.',
            category: 'Alumni',
            categoryColor: '#A855F7',
            date: new Date(2025, 0, 25),
            image: 'https://via.placeholder.com/300x200/7c3aed/ffffff?text=Donation'
        },
        { 
            id: 7, 
            title: 'AdDU Engineering Team Wins National', 
            description: 'Student team brings home prestigious award for innovation.',
            category: 'Achievement',
            categoryColor: '#10B981',
            date: new Date(2025, 1, 20),
            image: 'https://via.placeholder.com/300x200/059669/ffffff?text=Engineering+Win'
        },
        { 
            id: 8, 
            title: 'Dr. Juan dela Cruz Receives National', 
            description: 'AdDU professor honored for research and academic excellence.',
            category: 'Achievement',
            categoryColor: '#10B981',
            date: new Date(2025, 1, 12),
            image: 'https://via.placeholder.com/300x200/059669/ffffff?text=Award'
        },
        { 
            id: 9, 
            title: 'AdDU Debate Team Clinches Asian', 
            description: 'Student debaters triumph at prestigious international tournament.',
            category: 'Achievement',
            categoryColor: '#10B981',
            date: new Date(2025, 1, 2),
            image: 'https://via.placeholder.com/300x200/059669/ffffff?text=Debate+Team'
        }
    ];
    
    // Sample events
    var events = [
        {
            id: 1,
            title: 'Alumni Networking Mixer',
            date: new Date(2026, 3, 20),
            time: '6:00 PM - 8:00 PM',
            location: 'Student Center Ballroom',
            description: 'Join us for an evening of networking with fellow alumni. Light refreshments will be served.',
            capacity: 150,
            registered: 87,
            image: 'assets/images/networking.png',
            category: 'Networking'
        },
        {
            id: 2,
            title: 'Career Development Workshop',
            date: new Date(2026, 4, 5),
            time: '2:00 PM - 4:00 PM',
            location: 'Business School Room 201',
            description: 'Learn strategies for career advancement and industry insights from successful alumni.',
            capacity: 100,
            registered: 45,
            image: 'assets/images/workshop.png',
            category: 'Workshop'
        },
        {
            id: 3,
            title: 'Homecoming Celebration',
            date: new Date(2026, 4, 15),
            time: '5:00 PM - 10:00 PM',
            location: 'Campus Grounds',
            description: 'Celebrate homecoming with alumni from all graduation years. Games, food, and entertainment.',
            capacity: 300,
            registered: 156,
            image: 'assets/images/homecoming.png',
            category: 'Social'
        },
        {
            id: 4,
            title: 'Tech Industry Panel Discussion',
            date: new Date(2026, 4, 22),
            time: '3:00 PM - 5:00 PM',
            location: 'Engineering Building Auditorium',
            description: 'Hear from tech industry leaders about emerging trends and career opportunities.',
            capacity: 200,
            registered: 120,
            image: 'assets/images/panel.png',
            category: 'Professional'
        }
    ];
    
    // Sample alumni directory
    var alumni = [
        {
            id: 1,
            name: 'Sarah Chen',
            graduationYear: 2015,
            degree: 'BS Computer Science',
            company: 'Google',
            position: 'Senior Software Engineer',
            location: 'Mountain View, CA',
            avatar: 'assets/images/avatar-1.png'
        },
        {
            id: 2,
            name: 'Michael Johnson',
            graduationYear: 2018,
            degree: 'BS Business Administration',
            company: 'Microsoft',
            position: 'Product Manager',
            location: 'Seattle, WA',
            avatar: 'assets/images/avatar-2.png'
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            graduationYear: 2016,
            degree: 'BS Marketing',
            company: 'Apple',
            position: 'Marketing Specialist',
            location: 'Cupertino, CA',
            avatar: 'assets/images/avatar-3.png'
        },
        {
            id: 4,
            name: 'David Park',
            graduationYear: 2019,
            degree: 'MS Data Science',
            company: 'Amazon',
            position: 'Data Scientist',
            location: 'Seattle, WA',
            avatar: 'assets/images/avatar-4.png'
        }
    ];
    
    // Sample chat conversations
    var chatThreads = [
        {
            id: 1,
            name: 'Tech Alumni Group',
            lastMessage: 'Anyone attending the tech panel?',
            lastMessageTime: new Date(2026, 3, 15, 14, 30),
            unread: 2,
            members: ['Sarah Chen', 'Michael Johnson', 'You']
        },
        {
            id: 2,
            name: '2015 Graduation Class',
            lastMessage: 'Let\'s organize a reunion!',
            lastMessageTime: new Date(2026, 3, 15, 10, 15),
            unread: 0,
            members: ['Class of 2015']
        }
    ];
    
    return {
        getNotifications: function() {
            return notifications;
        },
        getNews: function() {
            return news;
        },
        getEvents: function() {
            return events;
        },
        getEventById: function(eventId) {
            return events.find(function(e) { return e.id == eventId; });
        },
        getAlumni: function() {
            return alumni;
        },
        getChatThreads: function() {
            return chatThreads;
        }
    };
}]);
