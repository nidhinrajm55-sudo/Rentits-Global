import { Request, Response } from 'express';
import { getDB } from '../config/database';
import { MockInterview, InterviewQuestion, InterviewResponse } from '../types';
import { AuthRequest } from '../middleware/auth';
import { GeminiService } from '../services/geminiService';
import { ObjectId } from 'mongodb';

export class InterviewController {
  private geminiService = new GeminiService();

  async startMockInterview(req: AuthRequest, res: Response) {
    try {
      const { jobTitle, experience, difficulty } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!jobTitle) {
        return res.status(400).json({ error: 'Job title is required' });
      }

      // Generate interview questions using Gemini
      const questions = await this.geminiService.generateInterviewQuestions(
        jobTitle, 
        experience || 'entry-level'
      );

      const mockInterview: MockInterview = {
        userId: user._id,
        jobTitle,
        questions,
        responses: [],
        createdAt: new Date()
      };

      const db = getDB();
      const result = await db.collection('mockInterviews').insertOne(mockInterview);

      res.status(201).json({
        interviewId: result.insertedId,
        jobTitle,
        questions: questions.slice(0, 1), // Return first question
        totalQuestions: questions.length
      });
    } catch (error) {
      console.error('Start mock interview error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async submitResponse(req: AuthRequest, res: Response) {
    try {
      const { interviewId, questionId, answer } = req.body;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!interviewId || !questionId || !answer) {
        return res.status(400).json({ error: 'Interview ID, question ID, and answer are required' });
      }

      // Analyze the response using Gemini
      const analysis = await this.geminiService.chatWithAssistant(
        `Analyze this interview answer and provide feedback: ${answer}`
      );

      const response: InterviewResponse = {
        questionId,
        answer,
        score: Math.floor(Math.random() * 40) + 60, // Placeholder score 60-100
        feedback: analysis
      };

      const db = getDB();
      await db.collection('mockInterviews').updateOne(
        { _id: new ObjectId(interviewId as string), userId: user._id },
        { $push: { responses: response as any } }
      );

      // Get next question
      const interview = await db.collection('mockInterviews').findOne({ 
        _id: new ObjectId(interviewId as string), 
        userId: user._id 
      });

      if (!interview) {
        return res.status(404).json({ error: 'Interview not found' });
      }

      const currentQuestionIndex = interview.responses.length;
      const nextQuestion = interview.questions[currentQuestionIndex];

      if (nextQuestion) {
        res.json({
          nextQuestion,
          response,
          progress: {
            current: currentQuestionIndex + 1,
            total: interview.questions.length
          }
        });
      } else {
        // Interview completed
        const averageScore = interview.responses.reduce((acc: number, resp: InterviewResponse) => 
          acc + (resp.score || 0), 0) / interview.responses.length;

        await db.collection('mockInterviews').updateOne(
          { _id: interviewId },
          { $set: { score: averageScore, completed: true } }
        );

        res.json({
          completed: true,
          score: averageScore,
          response,
          feedback: 'Interview completed successfully!'
        });
      }
    } catch (error) {
      console.error('Submit response error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getInterviewResults(req: AuthRequest, res: Response) {
    try {
      const { interviewId } = req.params;
      const user = req.user;

      if (!user || !user._id) {
        return res.status(401).json({ error: 'User not found' });
      }

      const db = getDB();
      const interview = await db.collection('mockInterviews').findOne({ 
        _id: new ObjectId(interviewId as string), 
        userId: user._id 
      });

      if (!interview) {
        return res.status(404).json({ error: 'Interview not found' });
      }

      res.json({ interview });
    } catch (error) {
      console.error('Get interview results error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getInterviewQuestions(req: Request, res: Response) {
    try {
      const { category, difficulty } = req.query;

      const questions: InterviewQuestion[] = [
        {
          question: "Tell me about yourself and your experience.",
          category: "behavioral",
          difficulty: "easy",
          suggestedAnswer: "Provide a concise summary of your professional background, highlighting relevant experience and achievements."
        },
        {
          question: "What are your greatest strengths?",
          category: "behavioral",
          difficulty: "medium",
          suggestedAnswer: "Focus on 2-3 key strengths relevant to the position, with specific examples."
        },
        {
          question: "Describe a challenging situation you faced at work and how you handled it.",
          category: "situational",
          difficulty: "medium",
          suggestedAnswer: "Use the STAR method: Situation, Task, Action, Result."
        }
      ];

      let filteredQuestions = questions;

      if (category) {
        filteredQuestions = filteredQuestions.filter(q => q.category === category);
      }

      if (difficulty) {
        filteredQuestions = filteredQuestions.filter(q => q.difficulty === difficulty);
      }

      res.json({ questions: filteredQuestions });
    } catch (error) {
      console.error('Get interview questions error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getInterviewTips(req: Request, res: Response) {
    try {
      const tips = [
        {
          category: "Preparation",
          tips: [
            "Research the company and the role thoroughly",
            "Practice common interview questions",
            "Prepare your own questions to ask the interviewer",
            "Review your resume and be ready to discuss your experience"
          ]
        },
        {
          category: "During the Interview",
          tips: [
            "Maintain good eye contact and body language",
            "Listen carefully to questions before answering",
            "Use the STAR method for behavioral questions",
            "Be honest and authentic in your responses"
          ]
        },
        {
          category: "Technical Interviews",
          tips: [
            "Think out loud when solving problems",
            "Clarify requirements before starting",
            "Discuss trade-offs and alternative approaches",
            "Don't be afraid to say 'I don't know' but explain how you'd find out"
          ]
        }
      ];

      res.json({ tips });
    } catch (error) {
      console.error('Get interview tips error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
