import { CalendarDays, Clock, MonitorPlay } from 'lucide-react';
import { AppLink } from '@/components/ui/app-link';
import { Badge } from '@/components/ui/badge';
import { formatDay } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { Course } from '@/types';

export function CourseCard({ course }: { course: Course }) {
    return (
        <AppLink href={routes.course(course.slug)} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-soft">
            <div className="aspect-16/9 bg-linear-to-br from-leaf to-teal">{course.cover_url && <img src={course.cover_url} alt="" loading="lazy" className="size-full object-cover" />}</div>
            <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center gap-2">
                    {course.category && <Badge tone="blue">{course.category}</Badge>}
                    <Badge tone={course.registration_open ? 'green' : 'neutral'}>{course.registration_open ? 'Inscrições abertas' : 'Inscrições fechadas'}</Badge>
                </div>
                <h3 className="font-display text-xl leading-snug font-bold group-hover:text-teal">{course.title}</h3>
                {course.summary && <p className="line-clamp-3 text-muted">{course.summary}</p>}
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm text-muted">
                    <li className="inline-flex items-center gap-1.5">
                        <MonitorPlay className="size-4" aria-hidden /> {course.mode}
                    </li>
                    {course.duration && (
                        <li className="inline-flex items-center gap-1.5">
                            <Clock className="size-4" aria-hidden /> {course.duration}
                        </li>
                    )}
                    {course.starts_on && (
                        <li className="inline-flex items-center gap-1.5">
                            <CalendarDays className="size-4" aria-hidden /> {formatDay(course.starts_on)}
                        </li>
                    )}
                </ul>
            </div>
        </AppLink>
    );
}
