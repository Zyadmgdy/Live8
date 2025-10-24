import React from 'react';
import { 
  Truck, 
  Shield, 
  Heart, 
  Users, 
  Award, 
  Globe, 
  ShoppingBag, 
  Star,
  ArrowRight,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Free shipping on orders over $50. Delivery within 2-3 business days.',
      stats: '24-48h'
    },
    {
      icon: Shield,
      title: 'Secure Shopping',
      description: 'Your data is protected with bank-level security encryption.',
      stats: '100% Safe'
    },
    {
      icon: Heart,
      title: 'Customer Love',
      description: 'Join 50,000+ satisfied customers who trust us with their style.',
      stats: '50K+'
    },
    {
      icon: Award,
      title: 'Quality Guarantee',
      description: '30-day hassle-free returns and quality assurance on all products.',
      stats: '30 Days'
    }
  ];

  const values = [
    {
      icon: Users,
      title: 'Customer First',
      description: 'Our customers are at the heart of everything we do. Their satisfaction drives our innovation.'
    },
    {
      icon: Globe,
      title: 'Sustainable Style',
      description: 'We\'re committed to eco-friendly practices and sustainable fashion choices.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'Always evolving to bring you the latest trends and shopping technologies.'
    },
    {
      icon: ShoppingBag,
      title: 'Quality Focus',
      description: 'Curating only the best products that meet our high standards of quality.'
    }
  ];

  const team = [
    {
      name: 'Zyad Magdy',
      role: 'Customer Experience',
      image: 'https://portfolio-update-five-phi.vercel.app/Zyad.jpg',
      description: 'Dedicated to ensuring every customer feels valued.'
    },
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
      description: 'Passionate about revolutionizing online shopping experiences.'
    },
    {
      name: 'Mike Chen',
      role: 'Head of Fashion',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      description: 'Former fashion editor with 10+ years in the industry.'
    },
    {
      name: 'Alex Rodriguez',
      role: 'Tech Lead',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      description: 'Building the future of e-commerce technology.'
    }
  ];

  const milestones = [
    { year: '2020', event: 'ShopStyle Founded', description: 'Started with a vision to revolutionize online shopping' },
    { year: '2021', event: '10,000 Customers', description: 'Reached our first major customer milestone' },
    { year: '2022', event: 'Mobile App Launch', description: 'Launched our award-winning mobile application' },
    { year: '2023', event: 'Global Expansion', description: 'Expanded to serve customers worldwide' },
    { year: '2024', event: 'Industry Awards', description: 'Recognized as top e-commerce platform' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              About ShopStyle
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8 leading-relaxed">
              Redefining online shopping with style, quality, and exceptional customer experiences since 2020.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-lg">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="h-5 w-5 text-yellow-300" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="h-5 w-5" />
                <span>50,000+ Customers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Award className="h-5 w-5" />
                <span>Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                ShopStyle was born from a simple idea: online shopping should be effortless, enjoyable, 
                and accessible to everyone. Founded in 2020, we set out to create a platform that 
                combines the latest fashion trends with cutting-edge technology.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Today, we're proud to serve over 50,000 customers worldwide, offering carefully 
                curated products that blend style, quality, and affordability. Our team of fashion 
                experts and tech enthusiasts work tirelessly to bring you the best shopping 
                experience possible.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <div className="text-2xl font-bold text-blue-600 mb-1">50K+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <div className="text-2xl font-bold text-purple-600 mb-1">1M+</div>
                  <div className="text-gray-600">Products Delivered</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <div className="text-2xl font-bold text-green-600 mb-1">24/7</div>
                  <div className="text-gray-600">Customer Support</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                  <div className="text-2xl font-bold text-orange-600 mb-1">98%</div>
                  <div className="text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <div className="text-center">
                  <ShoppingBag className="h-16 w-16 mx-auto mb-4 opacity-90" />
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-lg opacity-90 leading-relaxed">
                    To empower individuals to express their unique style through accessible, 
                    high-quality fashion while providing an unparalleled shopping experience 
                    that combines technology with personal touch.
                  </p>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-xl">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-green-400 rounded-full flex items-center justify-center shadow-xl">
                <Heart className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose ShopStyle?</h2>
            <p className="text-xl text-gray-600">
              We're committed to providing you with the best shopping experience from start to finish.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
                <div className="text-2xl font-bold text-blue-600">{feature.stats}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-r from-slate-50 to-blue-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do at ShopStyle.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                  <value.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to becoming a trusted name in e-commerce.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600"></div>
              
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.event}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              The passionate individuals behind ShopStyle's success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div 
                key={index}
                className="group text-center bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;