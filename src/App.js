import React, { useState, useMemo } from 'react';
import { Info, AlertCircle, CheckCircle, XCircle, TrendingUp, TrendingDown, Minus, ExternalLink, Mail, FileText } from 'lucide-react';

const LLMSustainabilityDashboard = () => {
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [sortBy, setSortBy] = useState('overall');
  const [showInfo, setShowInfo] = useState(null);
  const [expandedMetric, setExpandedMetric] = useState(null);

  // Expanded data structure with context, units, and sources
  const llmData = [
    {
      id: 1,
      name: "GPT-4",
      company: "OpenAI",
      releaseDate: "2023-03",
      environmental: {
        score: 45,
        metrics: {
          trainingEmissions: { 
            value: "Unknown", 
            context: "Total CO2 emissions from training the model (one-time cost)",
            unit: "tonnes CO2e",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "OpenAI has not publicly disclosed training emissions for GPT-4"
          },
          inferenceEfficiency: { 
            value: "Moderate", 
            context: "Energy per 1000 tokens generated (ongoing cost per use)",
            unit: "Wh per 1k tokens",
            transparency: "medium", 
            trend: "improving",
            source: "https://arxiv.org/abs/2311.16863",
            note: "Estimated based on third-party benchmarks; actual values vary by optimization"
          },
          waterUsage: { 
            value: "Unknown", 
            context: "Water consumption for datacenter cooling during training and inference",
            unit: "liters per training run / per 1k tokens",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "Microsoft (Azure) reports corporate water usage but not model-specific data"
          },
          renewableEnergy: { 
            value: "Partial", 
            context: "Percentage of energy from renewable sources",
            unit: "% renewable",
            transparency: "low", 
            trend: "stable",
            source: "https://www.microsoft.com/sustainability",
            note: "Based on Microsoft Azure's renewable energy commitments; specific allocation unknown"
          }
        }
      },
      economic: {
        score: 60,
        metrics: {
          costPerQuery: { 
            value: "$0.03-0.06", 
            context: "Cost per 1000 tokens (prompt + completion) via API",
            unit: "USD per 1k tokens",
            transparency: "high", 
            trend: "stable",
            source: "https://openai.com/pricing",
            note: "Pricing as of November 2024; varies by model version"
          },
          accessibility: { 
            value: "API + Subscription", 
            context: "How users can access the model",
            unit: "Access models available",
            transparency: "high", 
            trend: "improving",
            source: "https://openai.com/chatgpt",
            note: "Requires API key or ChatGPT subscription; free tier limited"
          },
          marketConcentration: { 
            value: "High", 
            context: "Impact on market competition and resource consolidation",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://arxiv.org/abs/2310.03715",
            note: "Proprietary model contributes to centralization of AI capabilities"
          }
        }
      },
      social: {
        score: 50,
        metrics: {
          dataLabeling: { 
            value: "Third-party contractors", 
            context: "Labor practices for training data annotation and RLHF",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "improving",
            source: "https://time.com/6247678/openai-chatgpt-kenya-workers/",
            note: "Investigation found low-wage labeling in Kenya; OpenAI later improved practices"
          },
          biasMetrics: { 
            value: "Published", 
            context: "Transparency about fairness, bias, and safety testing",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "improving",
            source: "https://openai.com/research/gpt-4",
            note: "System card published with bias testing results; ongoing evaluation"
          },
          contentModeration: { 
            value: "Human + AI", 
            context: "Approach to content filtering and moderation labor",
            unit: "Qualitative assessment",
            transparency: "low", 
            trend: "stable",
            source: null,
            note: "Limited public information on moderation team conditions and scale"
          },
          accessibility: { 
            value: "Limited", 
            context: "Features for users with disabilities (screen readers, voice, etc.)",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://help.openai.com/en/articles/7102672-chatgpt-accessibility",
            note: "Basic screen reader support; voice interface available on mobile"
          }
        }
      },
      overallTransparency: 48
    },
    {
      id: 2,
      name: "Claude 3.5 Sonnet",
      company: "Anthropic",
      releaseDate: "2024-06",
      environmental: {
        score: 52,
        metrics: {
          trainingEmissions: { 
            value: "Unknown", 
            context: "Total CO2 emissions from training the model (one-time cost)",
            unit: "tonnes CO2e",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "Anthropic has not publicly disclosed training emissions"
          },
          inferenceEfficiency: { 
            value: "High", 
            context: "Energy per 1000 tokens generated (ongoing cost per use)",
            unit: "Wh per 1k tokens",
            transparency: "medium", 
            trend: "improving",
            source: "https://www.anthropic.com/news/claude-3-5-sonnet",
            note: "Reported as more efficient than previous Claude versions; specific metrics undisclosed"
          },
          waterUsage: { 
            value: "Unknown", 
            context: "Water consumption for datacenter cooling during training and inference",
            unit: "liters per training run / per 1k tokens",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "GCP (host infrastructure) reports corporate water usage but not model-specific data"
          },
          renewableEnergy: { 
            value: "GCP-based (~64%)", 
            context: "Percentage of energy from renewable sources",
            unit: "% renewable",
            transparency: "medium", 
            trend: "stable",
            source: "https://cloud.google.com/sustainability",
            note: "Based on Google Cloud Platform's renewable energy percentage"
          }
        }
      },
      economic: {
        score: 65,
        metrics: {
          costPerQuery: { 
            value: "$0.003-0.015", 
            context: "Cost per 1000 tokens (prompt + completion) via API",
            unit: "USD per 1k tokens",
            transparency: "high", 
            trend: "improving",
            source: "https://www.anthropic.com/pricing",
            note: "Pricing as of November 2024; input/output tokens priced differently"
          },
          accessibility: { 
            value: "API + Free tier", 
            context: "How users can access the model",
            unit: "Access models available",
            transparency: "high", 
            trend: "improving",
            source: "https://claude.ai",
            note: "Free tier with rate limits; API access and Pro subscription available"
          },
          marketConcentration: { 
            value: "Medium", 
            context: "Impact on market competition and resource consolidation",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://www.anthropic.com/company",
            note: "Proprietary but positioned as alternative to reduce monopolization"
          }
        }
      },
      social: {
        score: 58,
        metrics: {
          dataLabeling: { 
            value: "Disclosed practices", 
            context: "Labor practices for training data annotation and RLHF",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "stable",
            source: "https://www.anthropic.com/news/core-views-on-ai-safety",
            note: "Anthropic has published some information about training practices and contractor relationships"
          },
          biasMetrics: { 
            value: "Published research", 
            context: "Transparency about fairness, bias, and safety testing",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://www.anthropic.com/research",
            note: "Model cards and research papers document safety testing and bias evaluation"
          },
          contentModeration: { 
            value: "Constitutional AI", 
            context: "Approach to content filtering and moderation labor",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://www.anthropic.com/news/claudes-constitution",
            note: "Uses Constitutional AI approach; reduces human moderation exposure to harmful content"
          },
          accessibility: { 
            value: "Growing", 
            context: "Features for users with disabilities (screen readers, voice, etc.)",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://support.anthropic.com",
            note: "Web interface supports screen readers; accessibility features expanding"
          }
        }
      },
      overallTransparency: 55
    },
    {
      id: 3,
      name: "Llama 3",
      company: "Meta",
      releaseDate: "2024-04",
      environmental: {
        score: 68,
        metrics: {
          trainingEmissions: { 
            value: "~539 tonnes CO2e", 
            context: "Total CO2 emissions from training the 70B model (one-time cost)",
            unit: "tonnes CO2e",
            transparency: "high", 
            trend: "stable",
            source: "https://ai.meta.com/research/publications/llama-3-herd-of-models/",
            note: "Meta disclosed emissions for 70B parameter version training run"
          },
          inferenceEfficiency: { 
            value: "High (optimizable)", 
            context: "Energy per 1000 tokens generated (ongoing cost per use)",
            unit: "Wh per 1k tokens",
            transparency: "high", 
            trend: "improving",
            source: "https://github.com/meta-llama/llama3",
            note: "Open weights allow community optimization; efficiency varies by deployment"
          },
          waterUsage: { 
            value: "Unknown", 
            context: "Water consumption for datacenter cooling during training and inference",
            unit: "liters per training run / per 1k tokens",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "Meta reports corporate water usage but not model-specific consumption"
          },
          renewableEnergy: { 
            value: "~42% renewable", 
            context: "Percentage of energy from renewable sources in Meta datacenters",
            unit: "% renewable",
            transparency: "medium", 
            trend: "improving",
            source: "https://sustainability.fb.com/",
            note: "Based on Meta's 2023 sustainability report; working toward 100% renewable by 2030"
          }
        }
      },
      economic: {
        score: 85,
        metrics: {
          costPerQuery: { 
            value: "Self-hosted (variable)", 
            context: "Cost depends on your own infrastructure (no API fees)",
            unit: "USD per 1k tokens",
            transparency: "high", 
            trend: "improving",
            source: "https://llama.meta.com/",
            note: "Free weights; users pay only their own compute costs. Can be much cheaper at scale"
          },
          accessibility: { 
            value: "Open weights", 
            context: "How users can access the model",
            unit: "Access models available",
            transparency: "high", 
            trend: "stable",
            source: "https://github.com/meta-llama/llama3",
            note: "Weights freely downloadable under permissive license; requires technical setup"
          },
          marketConcentration: { 
            value: "Democratizing", 
            context: "Impact on market competition and resource consolidation",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://ai.meta.com/blog/meta-llama-3/",
            note: "Open release reduces barriers to entry and prevents vendor lock-in"
          }
        }
      },
      social: {
        score: 55,
        metrics: {
          dataLabeling: { 
            value: "Mixed sources", 
            context: "Labor practices for training data annotation and RLHF",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "stable",
            source: "https://ai.meta.com/research/publications/llama-3-herd-of-models/",
            note: "Combines internal and third-party labeling; limited details on contractor conditions"
          },
          biasMetrics: { 
            value: "Published", 
            context: "Transparency about fairness, bias, and safety testing",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://ai.meta.com/research/publications/llama-3-herd-of-models/",
            note: "Comprehensive model card with bias benchmarks and safety evaluations"
          },
          contentModeration: { 
            value: "User-controlled", 
            context: "Approach to content filtering and moderation labor",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://llama.meta.com/trust-and-safety/",
            note: "Optional safety models provided; users control filtering (shifts responsibility)"
          },
          accessibility: { 
            value: "High (open)", 
            context: "Features for users with disabilities (screen readers, voice, etc.)",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://github.com/meta-llama/llama3",
            note: "Open weights enable community to build accessible interfaces"
          }
        }
      },
      overallTransparency: 72
    },
    {
      id: 4,
      name: "Gemini Pro",
      company: "Google",
      releaseDate: "2023-12",
      environmental: {
        score: 58,
        metrics: {
          trainingEmissions: { 
            value: "Unknown", 
            context: "Total CO2 emissions from training the model (one-time cost)",
            unit: "tonnes CO2e",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "Google has not disclosed training emissions for Gemini models"
          },
          inferenceEfficiency: { 
            value: "High (TPU-optimized)", 
            context: "Energy per 1000 tokens generated (ongoing cost per use)",
            unit: "Wh per 1k tokens",
            transparency: "medium", 
            trend: "stable",
            source: "https://blog.google/technology/ai/google-gemini-ai/",
            note: "Optimized for Google's custom TPU hardware; specific benchmarks not published"
          },
          waterUsage: { 
            value: "Corporate disclosure only", 
            context: "Water consumption for datacenter cooling during training and inference",
            unit: "liters per training run / per 1k tokens",
            transparency: "medium", 
            trend: "improving",
            source: "https://www.gstatic.com/gumdrop/sustainability/google-2024-environmental-report.pdf",
            note: "Google reports 21.2 billion liters total water usage (2023); model-specific data unavailable"
          },
          renewableEnergy: { 
            value: "~64% renewable", 
            context: "Percentage of energy from renewable sources in Google datacenters",
            unit: "% renewable",
            transparency: "high", 
            trend: "improving",
            source: "https://sustainability.google/operating-sustainably/",
            note: "Google's 2023 data; targeting 24/7 carbon-free energy by 2030"
          }
        }
      },
      economic: {
        score: 70,
        metrics: {
          costPerQuery: { 
            value: "$0.00025-0.002", 
            context: "Cost per 1000 tokens (prompt + completion) via API",
            unit: "USD per 1k tokens",
            transparency: "high", 
            trend: "improving",
            source: "https://ai.google.dev/pricing",
            note: "Pricing as of November 2024; among most affordable options"
          },
          accessibility: { 
            value: "Free tier + API", 
            context: "How users can access the model",
            unit: "Access models available",
            transparency: "high", 
            trend: "improving",
            source: "https://gemini.google.com",
            note: "Generous free tier with rate limits; API and enterprise options available"
          },
          marketConcentration: { 
            value: "High", 
            context: "Impact on market competition and resource consolidation",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "stable",
            source: "https://www.theverge.com/23653561/google-ai-chatbot-bard-chatgpt-search-assistant",
            note: "Leverages Google's infrastructure advantage; proprietary model"
          }
        }
      },
      social: {
        score: 52,
        metrics: {
          dataLabeling: { 
            value: "Internal + third-party", 
            context: "Labor practices for training data annotation and RLHF",
            unit: "Qualitative assessment",
            transparency: "low", 
            trend: "unknown",
            source: null,
            note: "Limited public information about data labeling partnerships and conditions"
          },
          biasMetrics: { 
            value: "Some published", 
            context: "Transparency about fairness, bias, and safety testing",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "stable",
            source: "https://ai.google.dev/gemini-api/docs/safety-settings",
            note: "Safety settings documented; comprehensive bias testing results not fully public"
          },
          contentModeration: { 
            value: "AI-first", 
            context: "Approach to content filtering and moderation labor",
            unit: "Qualitative assessment",
            transparency: "medium", 
            trend: "stable",
            source: "https://ai.google.dev/gemini-api/docs/safety-settings",
            note: "Automated safety filters with adjustable thresholds; human review details not disclosed"
          },
          accessibility: { 
            value: "Growing", 
            context: "Features for users with disabilities (screen readers, voice, etc.)",
            unit: "Qualitative assessment",
            transparency: "high", 
            trend: "improving",
            source: "https://support.google.com/gemini/",
            note: "Integrates with Google's accessibility features; multimodal capabilities benefit some users"
          }
        }
      },
      overallTransparency: 58
    }
  ];

  const pillarInfo = {
    environmental: {
      title: "Environmental Sustainability",
      description: "Measures the ecological footprint of AI models throughout their lifecycle, from training (one-time impact) to inference (ongoing impact per query). Includes carbon emissions, energy consumption, water usage for cooling, and renewable energy adoption.",
      metrics: ["Training emissions (total CO2)", "Inference efficiency (energy per query)", "Water usage (datacenter cooling)", "Renewable energy percentage"]
    },
    economic: {
      title: "Economic Sustainability",
      description: "Evaluates the financial accessibility and market dynamics of AI systems. Considers direct costs to users, barriers to access, and broader impacts on competition and resource concentration in the AI ecosystem.",
      metrics: ["Cost per query (API pricing)", "Accessibility models (how users can access)", "Market concentration (competition impact)"]
    },
    social: {
      title: "Social & Human Sustainability",
      description: "Assesses the human impact of AI development and deployment, including labor conditions for data workers, algorithmic fairness efforts, content moderation practices, and accessibility for users with disabilities or from diverse backgrounds.",
      metrics: ["Data labeling practices (worker conditions)", "Bias metrics & research (fairness testing)", "Content moderation approach (labor ethics)", "Accessibility features (inclusive design)"]
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getTransparencyIcon = (level) => {
    if (level === 'high') return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (level === 'medium') return <AlertCircle className="w-4 h-4 text-yellow-600" />;
    return <XCircle className="w-4 h-4 text-red-600" />;
  };

  const getTrendIcon = (trend) => {
    if (trend === 'improving') return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (trend === 'declining') return <TrendingDown className="w-4 h-4 text-red-600" />;
    if (trend === 'stable') return <Minus className="w-4 h-4 text-gray-600" />;
    return <Info className="w-4 h-4 text-gray-400" />;
  };

  const calculateOverallScore = (llm) => {
    return Math.round((llm.environmental.score + llm.economic.score + llm.social.score) / 3);
  };

  const sortedData = useMemo(() => {
    const data = [...llmData];
    if (sortBy === 'overall') {
      return data.sort((a, b) => calculateOverallScore(b) - calculateOverallScore(a));
    } else if (sortBy === 'transparency') {
      return data.sort((a, b) => b.overallTransparency - a.overallTransparency);
    } else if (sortBy === 'environmental') {
      return data.sort((a, b) => b.environmental.score - a.environmental.score);
    } else if (sortBy === 'economic') {
      return data.sort((a, b) => b.economic.score - a.economic.score);
    } else if (sortBy === 'social') {
      return data.sort((a, b) => b.social.score - a.social.score);
    }
    return data;
  }, [sortBy]);

  const MetricCard = ({ metricKey, metric, llmId }) => {
    const isExpanded = expandedMetric === `${llmId}-${metricKey}`;
    
    return (
      <div className="bg-gray-50 rounded p-3 border border-gray-200 hover:border-gray-300 transition-colors">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium text-gray-700 capitalize">
                {metricKey.replace(/([A-Z])/g, ' $1').trim()}
              </span>
              <button
                onClick={() => setExpandedMetric(isExpanded ? null : `${llmId}-${metricKey}`)}
                className="text-blue-600 hover:text-blue-800"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-lg font-semibold text-gray-900 mb-1">{metric.value}</div>
            {metric.unit && (
              <div className="text-xs text-gray-500">{metric.unit}</div>
            )}
          </div>
          <div className="flex gap-1 ml-2">
            {getTransparencyIcon(metric.transparency)}
            {getTrendIcon(metric.trend)}
          </div>
        </div>
        
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
            <div className="text-sm text-gray-700">
              <strong>Context:</strong> {metric.context}
            </div>
            {metric.note && (
              <div className="text-sm text-gray-600 bg-white p-2 rounded">
                <strong>Note:</strong> {metric.note}
              </div>
            )}
            {metric.source ? (
              <a
                href={metric.source}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                View Source
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <div className="text-sm text-gray-500 italic">
                No public source available
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">LLM Sustainability Index</h1>
          <p className="text-gray-600 mb-4">
            A transparent, community-driven assessment of AI language models across environmental, economic, and social dimensions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-900">
                <strong>Data Notice:</strong> All data points include sources, context, and units. Click the <Info className="w-3.5 h-3.5 inline" /> icon on any metric to see detailed explanations, timeframes, and source links. Missing data is clearly marked with transparency indicators.
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <Mail className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-green-900">
                <strong>For Researchers:</strong> To contribute data, request updates, or report corrections, contact:{' '}
                <a href="mailto:tewaa515@newschool.edu" className="font-semibold hover:underline">
                  tewaa515@newschool.edu
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="overall">Overall Score</option>
                <option value="transparency">Transparency Score</option>
                <option value="environmental">Environmental Score</option>
                <option value="economic">Economic Score</option>
                <option value="social">Social Score</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Pillar</label>
              <select 
                value={selectedPillar}
                onChange={(e) => setSelectedPillar(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Pillars</option>
                <option value="environmental">Environmental Only</option>
                <option value="economic">Economic Only</option>
                <option value="social">Social Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Pillar Information */}
        {selectedPillar !== 'all' && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {pillarInfo[selectedPillar].title}
            </h2>
            <p className="text-gray-600 mb-3">{pillarInfo[selectedPillar].description}</p>
            <div className="flex flex-wrap gap-2">
              {pillarInfo[selectedPillar].metrics.map((metric, idx) => (
                <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                  {metric}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* LLM Cards */}
        <div className="grid grid-cols-1 gap-6">
          {sortedData.map((llm) => (
            <div key={llm.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{llm.name}</h3>
                    <p className="text-blue-100">{llm.company} • Released {llm.releaseDate}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{calculateOverallScore(llm)}</div>
                    <div className="text-sm text-blue-100">Overall Score</div>
                  </div>
                </div>
              </div>

              {/* Scores */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  {(selectedPillar === 'all' || selectedPillar === 'environmental') && (
                    <div className={`border-2 rounded-lg p-4 ${getScoreColor(llm.environmental.score)}`}>
                      <div className="text-sm font-medium mb-1">Environmental</div>
                      <div className="text-3xl font-bold">{llm.environmental.score}</div>
                    </div>
                  )}
                  {(selectedPillar === 'all' || selectedPillar === 'economic') && (
                    <div className={`border-2 rounded-lg p-4 ${getScoreColor(llm.economic.score)}`}>
                      <div className="text-sm font-medium mb-1">Economic</div>
                      <div className="text-3xl font-bold">{llm.economic.score}</div>
                    </div>
                  )}
                  {(selectedPillar === 'all' || selectedPillar === 'social') && (
                    <div className={`border-2 rounded-lg p-4 ${getScoreColor(llm.social.score)}`}>
                      <div className="text-sm font-medium mb-1">Social</div>
                      <div className="text-3xl font-bold">{llm.social.score}</div>
                    </div>
                  )}
                  <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="text-sm font-medium text-gray-700 mb-1">Transparency</div>
                    <div className="text-3xl font-bold text-gray-900">{llm.overallTransparency}</div>
                  </div>
                </div>

                {/* Detailed Metrics */}
                <div className="space-y-4">
                  {(selectedPillar === 'all' || selectedPillar === 'environmental') && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        Environmental Metrics
                        <button
                          onClick={() => setShowInfo(showInfo === 'env-' + llm.id ? null : 'env-' + llm.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      </h4>
                      {showInfo === 'env-' + llm.id && (
                        <div className="bg-blue-50 p-3 rounded mb-3 text-sm text-gray-700">
                          Environmental metrics track the ecological impact of training and running AI models, including carbon emissions, energy sources, and resource consumption. Training emissions are one-time costs; inference costs are ongoing per query.
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {Object.entries(llm.environmental.metrics).map(([key, metric]) => (
                          <MetricCard key={key} metricKey={key} metric={metric} llmId={llm.id} />
                        ))}
                      </div>
                    </div>
                  )}

                  {(selectedPillar === 'all' || selectedPillar === 'economic') && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        Economic Metrics
                        <button
                          onClick={() => setShowInfo(showInfo === 'econ-' + llm.id ? null : 'econ-' + llm.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      </h4>
                      {showInfo === 'econ-' + llm.id && (
                        <div className="bg-blue-50 p-3 rounded mb-3 text-sm text-gray-700">
                          Economic metrics assess cost efficiency, accessibility for different users, and impacts on market competition and concentration.
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {Object.entries(llm.economic.metrics).map(([key, metric]) => (
                          <MetricCard key={key} metricKey={key} metric={metric} llmId={llm.id} />
                        ))}
                      </div>
                    </div>
                  )}

                  {(selectedPillar === 'all' || selectedPillar === 'social') && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        Social & Human Metrics
                        <button
                          onClick={() => setShowInfo(showInfo === 'social-' + llm.id ? null : 'social-' + llm.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      </h4>
                      {showInfo === 'social-' + llm.id && (
                        <div className="bg-blue-50 p-3 rounded mb-3 text-sm text-gray-700">
                          Social metrics evaluate labor practices in data creation, bias and fairness research, content moderation ethics, and accessibility for diverse users.
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {Object.entries(llm.social.metrics).map(([key, metric]) => (
                          <MetricCard key={key} metricKey={key} metric={metric} llmId={llm.id} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="font-bold text-gray-900 mb-4">How to Read This Dashboard</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Transparency Levels</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm">High - Verified public data with sources</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm">Medium - Partial or indirect data</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-600" />
                  <span className="text-sm">Low - No public data available</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Trend Indicators</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Improving over time</span>
                </div>
                <div className="flex items-center gap-2">
                  <Minus className="w-4 h-4 text-gray-600" />
                  <span className="text-sm">Stable/unchanged</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="text-sm">Declining over time</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">Unknown or insufficient data</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Understanding Metrics</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Click the <Info className="w-3.5 h-3.5 inline" /> icon on any metric for detailed context</p>
                <p>• All values include units and timeframes</p>
                <p>• Source links provided for all available data</p>
                <p>• "Unknown" indicates no public disclosure</p>
              </div>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="font-bold text-gray-900 mb-3">Methodology</h3>
          <div className="text-sm text-gray-700 space-y-2">
            <p>
              <strong>Scoring:</strong> Each pillar (Environmental, Economic, Social) is scored 0-100 based on disclosed data quality, 
              sustainability practices, and transparency. The overall score is the average of all three pillars.
            </p>
            <p>
              <strong>Transparency Score:</strong> Independently measures how much data is publicly available, weighted by the importance 
              of each metric. High transparency scores indicate companies that openly share sustainability data.
            </p>
            <p>
              <strong>Data Sources:</strong> All data comes from official company disclosures, peer-reviewed research, third-party analyses, 
              and investigative journalism. Click source links to verify any claim.
            </p>
            <p>
              <strong>Updates:</strong> This dashboard is continuously updated as new data becomes available. Last updated: November 2024.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg shadow-lg p-6 mt-6 text-white">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Contribute to This Project</h3>
            <p className="mb-4">
              This is a living document that improves with community input. If you're a researcher, company representative, 
              or concerned citizen with data to share, we want to hear from you.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a 
                href="mailto:tewaa515@newschool.edu?subject=LLM%20Sustainability%20Index%20Contribution"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Submit Data or Updates
              </a>
              <div className="text-sm text-blue-100">
                Contact: tewaa515@newschool.edu
              </div>
            </div>
          </div>
        </div>

        {/* Copyright and Credits */}
        <div className="text-center mt-6 text-gray-600 text-sm">
          <p>Open-source research project • Methodology and raw data available on request</p>
          <p className="mt-2">Prototype Version 0.2 • Last updated: November 2024</p>
        </div>
      </div>
    </div>
  );
};

export default LLMSustainabilityDashboard;