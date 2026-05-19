import prisma from '@/lib/db';
import { revalidatePath } from 'next/cache';

async function addQuestion(formData: FormData) {
  'use server';

  const text = formData.get('text') as string;
  const type = formData.get('type') as string;
  let options = formData.get('options') as string;
  const correctAnswer = formData.get('correctAnswer') as string;
  const topic = formData.get('topic') as string;

  await prisma.question.create({
    data: {
      text,
      type,
      options: options ? options.split(',').map(o => o.trim()) : [],
      correctAnswer,
      topic,
    },
  });

  revalidatePath('/');
}

export default async function Home() {
  const questions = await prisma.question.findMany();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-2 text-purple-400">Quiz Master</h1>
        <p className="text-gray-400">Create and manage your own quizzes</p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-7xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-2xl shadow-lg shadow-purple-500/10">
          <h2 className="text-3xl font-bold mb-6 text-purple-300">Add a New Question</h2>
          <form action={addQuestion} className="space-y-6">
            <div>
              <label htmlFor="text" className="block text-sm font-medium text-gray-300 mb-2">Question Text</label>
              <textarea id="text" name="text" rows={3} required className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 transition duration-200"></textarea>
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-300 mb-2">Type</label>
              <select id="type" name="type" required className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 transition duration-200">
                <option value="multiple_choice">Multiple Choice</option>
                <option value="true_false">True/False</option>
              </select>
            </div>

            <div>
              <label htmlFor="options" className="block text-sm font-medium text-gray-300 mb-2">Options (comma-separated)</label>
              <input type="text" id="options" name="options" className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 transition duration-200" placeholder="e.g., Option 1, Option 2"/>
            </div>

            <div>
              <label htmlFor="correctAnswer" className="block text-sm font-medium text-gray-300 mb-2">Correct Answer</label>
              <input type="text" id="correctAnswer" name="correctAnswer" required className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 transition duration-200" />
            </div>

            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">Topic</label>
              <input type="text" id="topic" name="topic" className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 transition duration-200" />
            </div>

            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-purple-500/50">Add Question</button>
          </form>
        </div>

        <div className="bg-gray-800 p-8 rounded-2xl shadow-lg shadow-blue-500/10">
            <h2 className="text-3xl font-bold mb-6 text-blue-300">Existing Questions</h2>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-4">
                {questions.map((q) => (
                    <div key={q.id} className="bg-gray-700 p-4 rounded-lg">
                        <p className="font-semibold text-lg">{q.text}</p>
                        <p className="text-sm text-gray-400 mt-1">Topic: {q.topic || 'N/A'}</p>
                        <p className="text-sm text-green-400 mt-1">Correct Answer: {q.correctAnswer}</p>
                    </div>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
