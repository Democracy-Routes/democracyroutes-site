<?php

namespace Grav\Theme;

use Grav\Common\Theme;

class Democracyroutes extends Theme
{
    public static function getSubscribedEvents(): array
    {
        return [
            'onThemeInitialized' => ['onThemeInitialized', 0],
        ];
    }

    public function onThemeInitialized(): void
    {
        $this->grav['assets']->addCss('theme://css/site.css', 100);
    }
}
