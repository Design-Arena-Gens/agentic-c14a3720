'use client';

import { useState, useEffect } from 'react';

interface AITalent {
  id: number;
  name: string;
  title: string;
  company: string;
  location: string;
  specialization: string;
  experience: string;
  education: string;
  linkedinUrl: string;
  keySkills: string[];
  recentWork: string;
}

export default function Home() {
  const [talents, setTalents] = useState<AITalent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialization, setFilterSpecialization] = useState('All');

  useEffect(() => {
    // Simulated data representing AI talent research
    const mockTalents: AITalent[] = [
      {
        id: 1,
        name: "Dr. Sarah Chen",
        title: "Machine Learning Research Scientist",
        company: "OpenAI",
        location: "San Francisco, CA",
        specialization: "Large Language Models",
        experience: "3 years",
        education: "PhD in Computer Science, Stanford",
        linkedinUrl: "https://linkedin.com/in/sarah-chen-ai",
        keySkills: ["Transformers", "NLP", "PyTorch", "TensorFlow", "RLHF"],
        recentWork: "Published 5 papers on LLM optimization and scaling"
      },
      {
        id: 2,
        name: "Marcus Rodriguez",
        title: "AI Engineer",
        company: "Google DeepMind",
        location: "London, UK",
        specialization: "Computer Vision",
        experience: "2 years",
        education: "MS in AI, MIT",
        linkedinUrl: "https://linkedin.com/in/marcus-rodriguez",
        keySkills: ["CNNs", "Object Detection", "GANs", "Python", "CUDA"],
        recentWork: "Developed novel architecture for real-time video analysis"
      },
      {
        id: 3,
        name: "Dr. Priya Sharma",
        title: "Research Scientist - Reinforcement Learning",
        company: "Meta AI",
        location: "New York, NY",
        specialization: "Reinforcement Learning",
        experience: "4 years",
        education: "PhD in Robotics, CMU",
        linkedinUrl: "https://linkedin.com/in/priya-sharma-rl",
        keySkills: ["RL Algorithms", "Multi-Agent Systems", "Simulation", "JAX"],
        recentWork: "Pioneer in multi-agent coordination systems"
      },
      {
        id: 4,
        name: "James Park",
        title: "Applied AI Researcher",
        company: "Anthropic",
        location: "San Francisco, CA",
        specialization: "AI Safety",
        experience: "2 years",
        education: "PhD in Computer Science, Berkeley",
        linkedinUrl: "https://linkedin.com/in/james-park-ai-safety",
        keySkills: ["Constitutional AI", "Alignment", "Ethics", "Python", "Research"],
        recentWork: "Leading work on interpretability and AI alignment"
      },
      {
        id: 5,
        name: "Dr. Elena Petrov",
        title: "Senior ML Engineer",
        company: "NVIDIA",
        location: "Santa Clara, CA",
        specialization: "Neural Architecture Search",
        experience: "3 years",
        education: "PhD in ML, ETH Zurich",
        linkedinUrl: "https://linkedin.com/in/elena-petrov-nas",
        keySkills: ["AutoML", "NAS", "Model Optimization", "CUDA", "PyTorch"],
        recentWork: "Automated neural architecture design for edge devices"
      },
      {
        id: 6,
        name: "Alex Thompson",
        title: "AI Research Engineer",
        company: "Cohere",
        location: "Toronto, Canada",
        specialization: "Generative AI",
        experience: "2 years",
        education: "MS in CS, University of Toronto",
        linkedinUrl: "https://linkedin.com/in/alex-thompson-gen-ai",
        keySkills: ["Diffusion Models", "GANs", "Text-to-Image", "Python", "JAX"],
        recentWork: "Breakthrough work in controllable image generation"
      },
      {
        id: 7,
        name: "Dr. Yuki Tanaka",
        title: "Research Scientist",
        company: "Stability AI",
        location: "Remote",
        specialization: "Diffusion Models",
        experience: "3 years",
        education: "PhD in AI, University of Tokyo",
        linkedinUrl: "https://linkedin.com/in/yuki-tanaka-diffusion",
        keySkills: ["Stable Diffusion", "Image Synthesis", "PyTorch", "Research"],
        recentWork: "Core contributor to open-source diffusion models"
      },
      {
        id: 8,
        name: "Sophia Williams",
        title: "ML Research Scientist",
        company: "Hugging Face",
        location: "Paris, France",
        specialization: "NLP & Transformers",
        experience: "2 years",
        education: "PhD in NLP, Oxford",
        linkedinUrl: "https://linkedin.com/in/sophia-williams-nlp",
        keySkills: ["BERT", "GPT", "Model Compression", "Python", "Transformers"],
        recentWork: "Efficient fine-tuning methods for large models"
      },
      {
        id: 9,
        name: "Dr. Raj Patel",
        title: "AI Researcher - Multimodal Learning",
        company: "Microsoft Research",
        location: "Seattle, WA",
        specialization: "Multimodal AI",
        experience: "4 years",
        education: "PhD in AI, Georgia Tech",
        linkedinUrl: "https://linkedin.com/in/raj-patel-multimodal",
        keySkills: ["Vision-Language Models", "CLIP", "Attention Mechanisms", "PyTorch"],
        recentWork: "Advanced vision-language understanding systems"
      },
      {
        id: 10,
        name: "Maria Garcia",
        title: "Applied ML Engineer",
        company: "Scale AI",
        location: "San Francisco, CA",
        specialization: "Data-Centric AI",
        experience: "2 years",
        education: "MS in ML, Stanford",
        linkedinUrl: "https://linkedin.com/in/maria-garcia-data-ai",
        keySkills: ["Data Quality", "Active Learning", "MLOps", "Python", "Kubernetes"],
        recentWork: "Innovative approaches to training data optimization"
      },
      {
        id: 11,
        name: "Dr. Kevin Zhang",
        title: "Research Scientist",
        company: "Apple AI/ML",
        location: "Cupertino, CA",
        specialization: "On-Device AI",
        experience: "3 years",
        education: "PhD in CS, Cornell",
        linkedinUrl: "https://linkedin.com/in/kevin-zhang-edge-ai",
        keySkills: ["Model Quantization", "Edge Computing", "CoreML", "Optimization"],
        recentWork: "Efficient neural networks for mobile devices"
      },
      {
        id: 12,
        name: "Dr. Amara Okafor",
        title: "AI Research Scientist",
        company: "DeepMind",
        location: "London, UK",
        specialization: "Graph Neural Networks",
        experience: "3 years",
        education: "PhD in ML, Cambridge",
        linkedinUrl: "https://linkedin.com/in/amara-okafor-gnn",
        keySkills: ["GNNs", "Graph Theory", "Molecular ML", "PyTorch Geometric"],
        recentWork: "Applying GNNs to drug discovery and protein folding"
      }
    ];

    setTimeout(() => {
      setTalents(mockTalents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredTalents = talents.filter(talent => {
    const matchesSearch =
      talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      talent.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      talent.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      talent.title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterSpecialization === 'All' ||
      talent.specialization === filterSpecialization;

    return matchesSearch && matchesFilter;
  });

  const specializations = ['All', ...Array.from(new Set(talents.map(t => t.specialization)))];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            AI Talent Finder
          </h1>
          <p className="text-lg text-gray-600">
            Top emerging AI engineers and researchers
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by name, company, or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Specialization
              </label>
              <select
                value={filterSpecialization}
                onChange={(e) => setFilterSpecialization(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Company</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Location</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Specialization</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Experience</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Education</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Key Skills</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Recent Work</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredTalents.map((talent, index) => (
                      <tr
                        key={talent.id}
                        className={index % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-semibold text-gray-900">{talent.name}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{talent.title}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{talent.company}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{talent.location}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {talent.specialization}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{talent.experience}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-600">{talent.education}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {talent.keySkills.map((skill, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-600 max-w-xs">{talent.recentWork}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a
                            href={talent.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                          >
                            LinkedIn →
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Research Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{filteredTalents.length}</div>
                  <div className="text-gray-700 font-medium">Total Profiles</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{specializations.length - 1}</div>
                  <div className="text-gray-700 font-medium">Specializations</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {Math.round(talents.reduce((acc, t) => acc + parseFloat(t.experience), 0) / talents.length * 10) / 10}y
                  </div>
                  <div className="text-gray-700 font-medium">Avg Experience</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
